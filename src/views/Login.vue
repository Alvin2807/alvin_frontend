<template>
    <v-app id="fondo">
        <hello-world/>
            <!--Formulario Login-->

          <div class="text-center mt-16" id="titulo">
              <img  class="mr-3" height="80" :src="require('../assets/logo.png')"/>
              <img  class="mx-3" height="70" :src="require('../assets/sistema.png')"/>
              <h3 class="white--text" id="sistema">Sistema de Inventario de Control e Insumos</h3>
          </div>
          <v-card width="430" class="mx-auto elevation-0 caption mt-5">
          <v-card-text>
     
              <div class="text-center">
                  <h3 class="mt-5" id="iniciar">Iniciar Sesión</h3>
              </div>
              <v-divider class="mt-3"></v-divider>
              <v-container>
                  <v-form ref="validacion">
                      <v-row class="mt-2">
                          <v-col
                              cols="12"
                              sm="6"
                              md="12"
                          >
                              <v-text-field
                                  v-model="editedItem.usuario"
                                  label="Usuario"
                                  prepend-inner-icon="account_circle"
                                  color="#074976"
                                  autocomplete="off"
                                  :rules="$rules.usuarioRules"
                                  class="text-sm-body-2"
                                  outlined
                                  id="usuario"
                                  dense
                                  height="50px"
                              >
                              </v-text-field>
                          </v-col>

                          <v-col
                              cols="12"
                              sm="6"
                              md="12"
                          >
                              <v-text-field
                                  v-model="editedItem.contrasena"
                                  label="Contraseña"
                                  prepend-inner-icon="mdi-lock" 
                                  color="#074976"
                                  autocomplete="off"
                                  :type="showPassword ? 'text' : 'password'"
                                  :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                  @click:append="showPassword = ! showPassword"
                                  id="contraseña"
                                  outlined
                                  dense
                                  class="text-sm-body-2"
                                  :rules="$rules.contraseñaRules"
                                  height="50px"
                              >
                              </v-text-field>
                          </v-col>
                      </v-row>
                  </v-form>
      
                  <v-card-actions>
                      <!-- accederSistema-->
                      <v-spacer></v-spacer>
                    <v-btn
                        class="white--text elvevation-0"
                        :loading="loading"
                        :disabled="loading"
                        width="150px"
                        color="#0F0C5F"
                        x-large
                        height="45px"
                        @click="accederSistema()"
                    >
                        Entrar
                    </v-btn>
                   
                  </v-card-actions>
              </v-container>
          </v-card-text>
          </v-card>
        <v-container>
         
  

            
           
        </v-container>
    </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
  import HelloWorld from '../components/HelloWorld'
  import 'sweetalert2/dist/sweetalert2.min.css';
  import { mapState } from 'vuex'
  import { mapMutations } from "vuex";
  import API from '@/api'

  export default {
    name: 'Login',

    components: {
      HelloWorld,
    },

    data () { 
        return { 
           editedTitulo:-1,
            loader: null,
            loading: false,
            showPassword: false,
            editedItem: { 
              usuario:'',
              contrasena:''
            }
          
         
        }
    },

   watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 2000)

        this.loader = null
      },
    },

    computed: {
      ...mapState(['loginDatos']),
    
    },


    methods: { 
      ...mapMutations(['mostrarDetallesLogin']),
        accederSistema: function  () { 
              if (this.$refs.validacion.validate()) { 
                this.loader = 'loading'
                API 
                  .post('login', this.editedItem)
                  .then(respuesta=> { 
                    if (respuesta.data.ok) {
                      this.mostrarDetallesLogin(respuesta.data.data)
                      this.mensajeAprobadoLogin(respuesta.data.aprobado)
                      localStorage.setItem('usuario', JSON.stringify(respuesta.data.data))
                      localStorage.setItem('codigo_despacho', this.loginDatos.codigo_despacho)
                      this.$router.push({path:'/inicio'})
                    } else { 
                    this.mensajeErrorLogin(respuesta.data.errorUsuario)
                    
                    }
                })  
              } 
        },

        mensajeAprobadoLogin: function(aprobado) { 
          Swal.fire({ 
            icon: 'success',
            title:'Genial',
            text: aprobado,
            showConfirmButton: false,
            timer: 1000
        })
        },

        mensajeErrorLogin:function (errorUsuario) { 
          Swal.fire({
            icon: 'error',
            title: errorUsuario,
            showConfirmButton:false,
            timer:1500
          })
        }

     
        
    }
  }
  
</script>

<style>
.custom-loader {
  animation: loader 1s infinite;
  display: flex;
}


#usuario { 
    font-size: 15px;
    color: mediumblue;
}

#contraseña { 
    font-size: 15px;
    color: mediumblue;
}


#fondo {
  /* background-color:#074976; */
  
  
  background-image: conic-gradient(#0F0C5F , white,#0F0C5F);
}

#titulo{ 
    font-size: 20px;
    font-family: "Times New Roman", Times, serif;
    color: #FDFEFE;
   
}

#iniciar { 
    font-size: 25px;
    font-family: "Times New Roman", Times, serif;
    
}

#sistema{
  font-family: "Gill Sans Extrabold", sans-serif;
  font-size: 30px;
}



@-moz-keyframes loader {
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
@-webkit-keyframes loader {
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
@-o-keyframes loader {
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
@keyframes loader {
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }

}



</style>
