module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // Configuração do plugin LESS
        less: {
            development: {
                files: {
                    // "Arquivo de Destino" : "Arquivo de Origem"
                    "dist/styles/main.css": "src/styles/main.less"
                }
            }
        },

        // Configuração do plugin Uglify (Compressão de JS)
        uglify: {
            target: {
                files: {
                    // "Arquivo de Destino" : "Arquivo de Origem"
                    "dist/scripts/main.min.js": "src/scripts/main.js"
                }
            }
        }
    });

    // Carregar os plugins que instalamos
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    // Registrar a tarefa padrão (roda tudo ao digitar 'grunt')
    grunt.registerTask('default', ['less', 'uglify']);
};