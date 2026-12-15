<?php

namespace App\Controller;

use App\Adapter\SignalementApiAdapter;
use App\Form\SignalementType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Contracts\HttpClient\Exception\ExceptionInterface;

final class SignalementController extends AbstractController
{
    // Injection de l'adaptateur API
    public function __construct(
        private SignalementApiAdapter $apiAdapter
    ) {
    }

    #[Route('/signalement/creation', name: 'app_signalement_creation', methods: ['GET', 'POST'])]
    public function creation(Request $request): Response
    {
        $session = $request->getSession();

        $keys = $session->get('signalement_keys', []);

        $signalements = $session->get('signalements', []);

        $form = $this->createForm(SignalementType::class);

        $statusCode = Response::HTTP_OK;

        // Génération de la clé à l'ouverture du formulaire
        if ($request->isMethod('GET')) {

            $key = bin2hex(random_bytes(16));

            $keys[$key] = null;

            $session->set('signalement_keys', $keys);

            $form->get('idempotency_key')->setData($key);
        }

        $form->handleRequest($request);

        if ($form->isSubmitted()) {

            $statusCode = Response::HTTP_UNPROCESSABLE_ENTITY;

            if ($form->isValid()) {

                $key = $form->get('idempotency_key')->getData();

                // Vérification de la clé
                if (!array_key_exists($key, $keys)) {

                    $form->addError(new FormError(
                        'La clé de soumission est invalide. Veuillez recharger le formulaire.'
                    ));

                } else {

                    // Réutilisation de la référence si la clé
                    // a déjà été traitée
                    if ($keys[$key] !== null) {

                        $reference = $keys[$key];

                    } else {

                        // Récupération des données du formulaire
                        $data = $form->getData();

                        try {

                            // Appel de l'API pédagogique
                            // en passant par l'adaptateur
                            $resultat = $this->apiAdapter->creerSignalement(
                                $data,
                                $key
                            );

                            // Vérification de la réponse HTTP
                            if (in_array(
                                $resultat['statusCode'],
                                [200, 201],
                                true
                            )) {

                                // Récupération des données retournées
                                // par l'API
                                $signalementApi = $resultat['data'];

                                $reference = $signalementApi['reference'];

                                // Correspondance des catégories
                                $categories = [
                                    'voirie' => 'Voirie & Chaussée',
                                    'eclairage' => 'Éclairage',
                                    'proprete' => 'Espaces verts & Propreté',
                                    'mobilier' => 'Mobilier urbain',
                                ];

                                // Correspondance des statuts API
                                $statuts = [
                                    'submitted' => 'Déposé',
                                    'in_progress' => 'En cours de traitement',
                                    'resolved' => 'Résolu',
                                    'rejected' => 'Non retenu',
                                ];

                                $statut = $statuts[
                                    $signalementApi['status']
                                ] ?? $signalementApi['status'];

                                // Transformation de l'historique
                                $historique = [];

                                foreach (
                                    $signalementApi['history'] ?? []
                                    as $evenement
                                ) {

                                    $historique[] = [
                                        'statut' => $statuts[
                                            $evenement['status']
                                        ] ?? $evenement['status'],

                                        'date' => $evenement['at'],

                                        'message' => match ($evenement['status']) {
                                            'submitted' => 'Votre signalement a été déposé.',
                                            'in_progress' => 'Votre signalement est en cours de traitement.',
                                            'resolved' => 'Votre signalement a été résolu.',
                                            'rejected' => 'Votre signalement n’a pas été retenu.',
                                            default => 'Le statut du signalement a été modifié.',
                                        },
                                    ];
                                }

                                // Conservation des informations en session
                                // pour identifier les signalements du citoyen
                                $signalements[$reference] = [
                                    'id' => $signalementApi['id'],

                                    'reference' => $reference,

                                    'titre' => $signalementApi['title'],

                                    'categorie' => $categories[
                                        $signalementApi['category']
                                    ] ?? $signalementApi['category'],

                                    'quartier' => $signalementApi['district'],

                                    'adresse' => $data['adresse'],

                                    'description' => $data['description'],

                                    'statut' => $statut,

                                    'date_creation' => $signalementApi['created_at'],

                                    'historique' => $historique,
                                ];

                                $session->set(
                                    'signalements',
                                    $signalements
                                );

                                // Association de la clé à la référence
                                // retournée par l'API
                                $keys[$key] = $reference;

                                $session->set(
                                    'signalement_keys',
                                    $keys
                                );

                            } elseif ($resultat['statusCode'] === 422) {

                                // Correspondance des champs API
                                // avec les champs Symfony
                                $champs = [
                                    'title' => 'titre',
                                    'category' => 'categorie',
                                    'district' => 'quartier',
                                    'description' => 'description',
                                ];

                                $erreurs = $resultat['data']['fields'] ?? [];

                                if (empty($erreurs)) {

                                    $form->addError(new FormError(
                                        'Les données du signalement sont invalides.'
                                    ));
                                }

                                foreach ($erreurs as $champ => $message) {

                                    $champSymfony = $champs[$champ] ?? null;

                                    if (
                                        $champSymfony !== null
                                        && $form->has($champSymfony)
                                    ) {

                                        $form->get($champSymfony)->addError(
                                            new FormError($message)
                                        );

                                    } else {

                                        $form->addError(
                                            new FormError($message)
                                        );
                                    }
                                }

                            } else {

                                // Autres erreurs retournées par l'API
                                $form->addError(new FormError(
                                    $resultat['data']['error']
                                    ?? 'Impossible de déposer le signalement.'
                                ));

                                if ($resultat['statusCode'] >= 500) {

                                    $statusCode =
                                        Response::HTTP_SERVICE_UNAVAILABLE;
                                }
                            }

                        } catch (ExceptionInterface $exception) {

                            // Gestion d'une API indisponible
                            $form->addError(new FormError(
                                'Le service de signalement est momentanément indisponible. Veuillez réessayer.'
                            ));

                            $statusCode =
                                Response::HTTP_SERVICE_UNAVAILABLE;
                        }
                    }

                    // Redirection uniquement si le dépôt a réussi
                    if ($form->isValid() && isset($reference)) {

                        return $this->redirectToRoute(
                            'app_signalement_suivi',
                            [
                                'reference' => $reference,
                            ],
                            Response::HTTP_SEE_OTHER
                        );
                    }
                }
            }
        }

        // Affichage du formulaire
        return $this->render(
            'signalement/creation.html.twig',
            [
                'form' => $form->createView(),
            ],
            new Response(status: $statusCode)
        );
    }

    #[Route('/mes-signalements', name: 'app_signalement_liste', methods: ['GET'])]
    public function liste(Request $request): Response
    {
        // Simulation d'une erreur de chargement
        // Disponible uniquement en environnement de développement
        if (
            $this->getParameter('kernel.environment') === 'dev'
            && $request->query->get('erreur') === '1'
        ) {
            return $this->render(
                'signalement/liste.html.twig',
                [
                    'signalements' => [],
                    'erreur' => true,
                ],
                new Response(
                    status: Response::HTTP_SERVICE_UNAVAILABLE
                )
            );
        }

        // Récupération des signalements appartenant
        // à la session du citoyen
        $signalementsSession = $request->getSession()->get(
            'signalements',
            []
        );

        $signalements = [];

        // Correspondance des statuts API
        $statuts = [
            'submitted' => 'Déposé',
            'in_progress' => 'En cours de traitement',
            'resolved' => 'Résolu',
            'rejected' => 'Non retenu',
        ];

        try {

            foreach (
                $signalementsSession as $reference => $signalement
            ) {

                // Ignorer les anciens signalements simulés
                if (!isset($signalement['id'])) {

                    continue;
                }

                // Récupération du signalement actualisé
                // depuis l'API pédagogique
                $resultat = $this->apiAdapter->getSignalement(
                    $signalement['id']
                );

                // Ignorer les signalements qui n'existent plus
                if ($resultat['statusCode'] === 404) {

                    continue;
                }

                // Gestion des erreurs de l'API
                if ($resultat['statusCode'] !== 200) {

                    return $this->render(
                        'signalement/liste.html.twig',
                        [
                            'signalements' => [],
                            'erreur' => true,
                        ],
                        new Response(
                            status: Response::HTTP_SERVICE_UNAVAILABLE
                        )
                    );
                }

                $data = $resultat['data'];

                // Vérification de l'identité du signalement
                // notamment après un redémarrage de l'API
                if (
                    $data['reference'] !== $reference
                    || $data['created_at'] !== $signalement['date_creation']
                ) {

                    continue;
                }

                // Actualisation du statut depuis l'API
                $signalement['statut'] =
                    $statuts[$data['status']]
                    ?? $data['status'];

                // Ajout du signalement actualisé à la liste
                $signalements[$reference] = $signalement;
            }

        } catch (ExceptionInterface $exception) {

            // Gestion d'une API indisponible
            return $this->render(
                'signalement/liste.html.twig',
                [
                    'signalements' => [],
                    'erreur' => true,
                ],
                new Response(
                    status: Response::HTTP_SERVICE_UNAVAILABLE
                )
            );
        }

        // Affichage des signalements les plus récents
        $signalements = array_reverse($signalements);

        return $this->render(
            'signalement/liste.html.twig',
            [
                'signalements' => $signalements,
                'erreur' => false,
            ]
        );
    }

    #[Route('/signalement/suivi/{reference}', name: 'app_signalement_suivi', methods: ['GET'])]
    public function suivi(
        string $reference,
        Request $request
    ): Response
    {
        // Simulation d'une erreur de chargement du suivi
        // Disponible uniquement en environnement de développement
        if (
            $this->getParameter('kernel.environment') === 'dev'
            && $request->query->get('erreur') === '1'
        ) {
            return $this->render(
                'signalement/suivi.html.twig',
                [
                    'reference' => $reference,
                    'signalement' => null,
                    'erreur' => true,
                ],
                new Response(
                    status: Response::HTTP_SERVICE_UNAVAILABLE
                )
            );
        }

        // Récupération des signalements de la session citoyenne
        $signalements = $request->getSession()->get(
            'signalements',
            []
        );

        // Recherche du signalement par sa référence
        $signalement = $signalements[$reference] ?? null;

        // Vérification de l'appartenance à la session
        if (
            $signalement === null
            || !isset($signalement['id'])
        ) {

            return $this->render(
                'signalement/suivi.html.twig',
                [
                    'reference' => $reference,
                    'signalement' => null,
                    'erreur' => false,
                ],
                new Response(
                    status: Response::HTTP_NOT_FOUND
                )
            );
        }

        try {

            // Récupération des données actualisées depuis l'API
            $resultat = $this->apiAdapter->getSignalement(
                $signalement['id']
            );

            if ($resultat['statusCode'] === 200) {

                $data = $resultat['data'];

                // Vérification de l'identité du signalement
                // Utile notamment après un redémarrage de l'API
                if (
                    $data['reference'] !== $reference
                    || $data['created_at'] !== $signalement['date_creation']
                ) {

                    return $this->render(
                        'signalement/suivi.html.twig',
                        [
                            'reference' => $reference,
                            'signalement' => null,
                            'erreur' => false,
                        ],
                        new Response(
                            status: Response::HTTP_NOT_FOUND
                        )
                    );
                }

                // Correspondance des statuts de l'API
                // avec les libellés de l'application citoyenne
                $statuts = [
                    'submitted' => 'Déposé',
                    'in_progress' => 'En cours de traitement',
                    'resolved' => 'Résolu',
                    'rejected' => 'Non retenu',
                ];

                // Actualisation du statut depuis l'API
                $signalement['statut'] =
                    $statuts[$data['status']]
                    ?? $data['status'];

                // Actualisation de l'historique
                $signalement['historique'] = [];

                foreach ($data['history'] ?? [] as $evenement) {

                    $signalement['historique'][] = [

                        'statut' => $statuts[
                            $evenement['status']
                        ] ?? $evenement['status'],

                        'date' => $evenement['at'],

                        'message' => match ($evenement['status']) {
                            'submitted' => 'Votre signalement a été déposé.',
                            'in_progress' => 'Votre signalement est en cours de traitement.',
                            'resolved' => 'Votre signalement a été résolu.',
                            'rejected' => 'Votre signalement n’a pas été retenu.',
                            default => 'Le statut du signalement a été modifié.',
                        },
                    ];
                }

                // Affichage du signalement actualisé
                return $this->render(
                    'signalement/suivi.html.twig',
                    [
                        'reference' => $reference,
                        'signalement' => $signalement,
                        'erreur' => false,
                    ]
                );
            }

            // Signalement introuvable dans l'API
            if ($resultat['statusCode'] === 404) {

                return $this->render(
                    'signalement/suivi.html.twig',
                    [
                        'reference' => $reference,
                        'signalement' => null,
                        'erreur' => false,
                    ],
                    new Response(
                        status: Response::HTTP_NOT_FOUND
                    )
                );
            }

        } catch (ExceptionInterface $exception) {

            // L'API est indisponible
        }

        // Affichage de l'état d'erreur
        return $this->render(
            'signalement/suivi.html.twig',
            [
                'reference' => $reference,
                'signalement' => null,
                'erreur' => true,
            ],
            new Response(
                status: Response::HTTP_SERVICE_UNAVAILABLE
            )
        );
    }
}