<?php

namespace App\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Validator\Constraints\NotBlank;
use Symfony\Component\Validator\Constraints\Regex;
use Symfony\Component\Validator\Constraints\Length;

class SignalementType extends AbstractType
{
    public function buildForm(
        FormBuilderInterface $builder,
        array $options
    ): void
    {
        $builder

            // Titre du signalement
            ->add('titre', TextType::class, [
                'label' => 'Titre du signalement',
                'required' => true,
                'attr' => [
                    'placeholder' => 'Ex. Nid-de-poule sur la chaussée',
                ],
                'constraints' => [
                    new NotBlank(
                        message: 'Veuillez renseigner un titre.'
                    ),
                    new Length(min: 5, max: 80),
                ],
            ])

            // Catégorie du problème
            ->add('categorie', ChoiceType::class, [
                'label' => 'Catégorie du problème',
                'placeholder' => 'Sélectionnez une catégorie',
                'help' => 'Choisissez la catégorie correspondant le mieux au problème rencontré.',
                'choices' => [
                    'Voirie & Chaussée' => 'voirie',
                    'Éclairage' => 'eclairage',
                    'Espaces verts & Propreté' => 'proprete',
                    'Mobilier urbain' => 'mobilier',
                ],
                'required' => true,
                'constraints' => [
                    new NotBlank(
                        message: 'Veuillez sélectionner une catégorie.'
                    ),
                ],
            ])

            // Quartier du problème
            ->add('quartier', ChoiceType::class, [
                'label' => 'Quartier du problème',
                'placeholder' => 'Sélectionnez un quartier',
                'choices' => [
                    'Centre' => 'Centre',
                    'Nord' => 'Nord',
                    'Sud' => 'Sud',
                ],
                'required' => true,
                'constraints' => [
                    new NotBlank(
                        message: 'Veuillez sélectionner un quartier.'
                    ),
                ],
            ])

            // Adresse du problème
            ->add('adresse', TextType::class, [
                'label' => 'Adresse du problème',
                'help' => 'Indiquez une adresse suffisamment précise pour localiser le problème.',
                'required' => true,
                'attr' => [
                    'placeholder' => 'Ex. 12 rue de la République',
                ],
                'constraints' => [
                    new NotBlank(
                        message: 'Veuillez renseigner une adresse.'
                    ),
                ],
            ])

            // Description du problème
            ->add('description', TextareaType::class, [
                'label' => 'Description du problème',
                'help' => 'Précisez la nature du problème et les informations utiles à son traitement.',
                'required' => true,
                'attr' => [
                    'placeholder' => 'Décrivez le problème rencontré...',
                    'rows' => 5,
                ],
                'constraints' => [
                    new NotBlank(
                        message: 'Veuillez décrire le problème.'
                    ),
                    new Length(min: 20, max: 1000),
                ],
            ])

            // Clé unique pour identifier la soumission
            ->add('idempotency_key', HiddenType::class, [
                'mapped' => false,
                'required' => true,
                'constraints' => [
                    new NotBlank(
                        message: 'La clé de soumission est manquante.'
                    ),
                    new Regex(
                        pattern: '/\A[a-f0-9]{32}\z/',
                        message: 'La clé de soumission est invalide.'
                    ),
                ],
            ]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => null,
            'csrf_protection' => true,
        ]);
    }
}