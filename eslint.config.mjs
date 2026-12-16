// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
    ignores: ['public/*', 'node_modules/*'],
    rules: {
        // CORE
        // Désactive la vérification de l'indentation
        indent: 'off',
        // Désactive l'exigence des accolades pour les blocs if et else
        curly: 'off',
        // Permet l'utilisation de noms de variables commençant par un underscore
        'no-underscore-dangle': 'off',
        // Désactive l'interdiction les expressions inutilisées
        'no-unused-expressions': 'off',
        // VUE / NUXT
        // Erreur si les attributs dans les composants ne sont pas dans l'ordre recommandé
        'vue/attributes-order': 'error',
        // Désactive la vérification de l'indentation dans les balises <script> des composants
        'vue/script-indent': 'off',
        // Erreur si une prop n'a pas de type défini
        'vue/require-prop-types': 'error',
        // Erreur si une prop n'a pas le type défini approprié
        'vue/require-prop-type-constructor': 'error',
        // Erreur si chaque prop non requis n'a pas de valeur par défaut
        'vue/require-default-prop': 'error',
        // Erreur si les noms de variables ne suivent pas le camelCase
        camelcase: [
            'warn',
            {
                // Ignore les noms des propriétés d'objet
                properties: 'never',
                // Ignore les noms dans les imports
                ignoreImports: true,
                // Ignore les noms dans les destructurations
                ignoreDestructuring: true,
            },
        ],
        // Désactive l'erreur si v-text ou v-html est utilisé dans les composants (SITitle, SILabel)
        'vue/no-v-text-v-html-on-component': ['error', { allow: ['component'] }],
        // Permet l'utilisation de l'opérateur new sans affectation à une variable
        'no-new': 'off',
        // Oblige à n'utiliser qu'un seul élément en root dans les templates
        'vue/no-multiple-template-root': 'off',
    },
})
