<?php

namespace App\Controller;

use App\Form\SignalementType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class SignalementController extends AbstractController
{
    #[Route('/signalement/creation', name: 'app_signalement_creation', methods: ['GET', 'POST'])]
    public function creation(Request $request): Response
    {
        $session = $request->getSession();

        $keys = $session->get('signalement_keys', []);

        $signalements = $session->get('signalements', []);

        $form = $this->createForm(SignalementType::class);

        // Génération de la clé à l'ouverture du formulaire
        if ($request->isMethod('GET')) {

            $key = bin2hex(random_bytes(16));

            $keys[$key] = null;

            $session->set('signalement_keys', $keys);

            $form->get('idempotency_key')->setData($key);
        }

        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {

            $key = $form->get('idempotency_key')->getData();

            // Vérification de la clé
            if (!array_key_exists($key, $keys)) {

                $form->addError(new FormError(
                    'La clé de soumission est invalide. Veuillez recharger le formulaire.'
                ));

            } else {

                // Réutilisation de la référence si la clé a déjà été traitée
                if ($keys[$key] !== null) {

                    $reference = $keys[$key];

                } else {

                    // Génération temporaire de la référence
                    do {
                        $reference = 'NOV-' . strtoupper(
                            bin2hex(random_bytes(4))
                        );
                    } while (
                        isset($signalements[$reference])
                        || in_array($reference, $keys, true)
                    );

                    // Récupération des données du formulaire
                    $data = $form->getData();

                    // Correspondance des catégories
                    $categories = [
                        'voirie' => 'Voirie & Chaussée',
                        'eclairage' => 'Éclairage & Mobilier urbain',
                        'proprete' => 'Espaces verts & Propreté',
                        'autre' => 'Autre',
                    ];

                    $dateCreation = new \DateTimeImmutable(
                        'now',
                        new \DateTimeZone('Europe/Paris')
                    );

                    // Enregistrement temporaire du signalement
                    $signalements[$reference] = [
                        'reference' => $reference,
                        'categorie' => $categories[$data['categorie']],
                        'adresse' => $data['adresse'],
                        'description' => $data['description'],
                        'statut' => 'Reçu',
                        'date_creation' => $dateCreation->format(DATE_ATOM),

                        'historique' => [
                            [
                                'statut' => 'Reçu',
                                'date' => $dateCreation->format(DATE_ATOM),
                                'message' => 'Votre signalement a été reçu.',
                            ],
                        ],
                    ];

                    // Conservation des signalements en session
                    $session->set('signalements', $signalements);

                    // Association de la clé à la référence
                    $keys[$key] = $reference;

                    $session->set('signalement_keys', $keys);
                }

                return $this->redirectToRoute(
                    'app_signalement_suivi',
                    [
                        'reference' => $reference,
                    ],
                    Response::HTTP_SEE_OTHER
                );
            }
        }

        // Gestion des réponses HTTP
        $statusCode = $form->isSubmitted()
            ? Response::HTTP_UNPROCESSABLE_ENTITY
            : Response::HTTP_OK;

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

        // Récupération des signalements enregistrés
        $signalements = $request->getSession()->get(
            'signalements',
            []
        );

        // Affichage des signalements les plus récents en premier
        $signalements = array_reverse($signalements);

        return $this->render('signalement/liste.html.twig', [
            'signalements' => $signalements,
            'erreur' => false,
        ]);
    }

    #[Route('/signalement/suivi/{reference}', name: 'app_signalement_suivi', methods: ['GET'])]
    public function suivi(
        string $reference,
        Request $request
    ): Response
    {
        $signalements = $request->getSession()->get(
            'signalements',
            []
        );

        // Recherche du signalement par sa référence
        $signalement = $signalements[$reference] ?? null;

        return $this->render(
            'signalement/suivi.html.twig',
            [
                'reference' => $reference,
                'signalement' => $signalement,
            ],
            new Response(
                status: $signalement !== null
                    ? Response::HTTP_OK
                    : Response::HTTP_NOT_FOUND
            )
        );
    }
}