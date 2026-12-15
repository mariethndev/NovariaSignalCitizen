<?php

namespace App\Adapter;

use Symfony\Contracts\HttpClient\HttpClientInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

class SignalementApiAdapter
{
    public function __construct(
        private HttpClientInterface $client,

        #[Autowire('%env(NOVARIA_API_URL)%')]
        private string $apiUrl,

        #[Autowire('%env(NOVARIA_API_TOKEN)%')]
        private string $token,

        #[Autowire('%env(NOVARIA_API_READ_TOKEN)%')]
        private string $readToken
    ) {
    }

    // Créer un signalement
    public function creerSignalement(
        array $data,
        string $key
    ): array
    {
        $payload = [
            'title' => $data['titre'],
            'category' => $data['categorie'],
            'district' => $data['quartier'],
            'description' => $data['description']
                . "\nAdresse : " . $data['adresse'],
        ];

        $response = $this->client->request(
            'POST',
            $this->apiUrl . '/signalements',
            [
                'headers' => [
                    'Authorization' => 'Bearer ' . $this->token,
                    'Idempotency-Key' => $key,
                ],
                'json' => $payload,
                'timeout' => 10,
            ]
        );

        return [
            'statusCode' => $response->getStatusCode(),
            'data' => $response->toArray(false),
        ];
    }

    // Consulter un signalement depuis l'API
    public function getSignalement(int $id): array
    {
        $response = $this->client->request(
            'GET',
            $this->apiUrl . '/signalements/' . $id,
            [
                'headers' => [
                    'Authorization' => 'Bearer ' . $this->readToken,
                ],
                'timeout' => 10,
            ]
        );

        return [
            'statusCode' => $response->getStatusCode(),
            'data' => $response->toArray(false),
        ];
    }
}