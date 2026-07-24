<template>
 <v-app>
   <v-container>
     <v-card class="elevation-0">
       <v-toolbar class="elevation-0" id="cabeceraTitulo">
          <div>
            <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
          </div>
          <v-spacer></v-spacer>
          <v-btn
            class="elavation-0"
            outlined
            small
            text
            dark
            color="red"
            @click="salir()"
          >
          <v-icon dark>close</v-icon>
          </v-btn>
       </v-toolbar>
       <v-card-text>
         <v-form ref="validacion">
           <v-row class="mt-3">
              <v-col
                cols="3"
                sm="3"
                >
                <v-text-field
                    v-model="editedItem.nombre_modelo"
                    label="Modelo"
                    color="#1A5276"
                    class="caption my-input"  
                    maxlength="100"
                    autocomplete="off"
                    type="text"
                    :rules="$rules.required"
                    dense
                  >
                </v-text-field>
              </v-col>
              <v-btn-toggle
                v-model="botones"
              >
                <v-btn
                  color="#1A5276"
                  text
                  outlined
                  :disabled="disabled"
                  :loading="btnGuardar"
                  @click="guardar()"
                >
                  guardar
                </v-btn>
                <v-btn
                  color="#1A5276"
                  text
                  outlined
                  @click="limpiar()"
                >
                 limpiar
                </v-btn>

              </v-btn-toggle>
           </v-row>
         </v-form>
          <v-toolbar class="elevation-0">
            <v-spacer></v-spacer>
              <v-col
                cols="3"
                sm="3"
                >
                <v-text-field
                    v-model="search"
                    label="Buscar"
                    single-line
                    dense
                    hide-details
                    clearable
                    class="caption"
                    color="#1A5276"  
                    placeholder="Buscar"
                    append-icon="mdi-magnify"
                  >
                </v-text-field>
              </v-col>
          </v-toolbar>
         <v-data-table
         :headers="headers"
          :items="desserts"
          class="elevation-0"
          :items-per-page="10"
          :search="search"
          no-data-text="No se encontro resultado para mostrar"
          :footer-props="{itemsPerPageText: 'Modelos por páginas'}"
          :loading="datos"
          loading-text="Cargando Por favor espere..."
          no-results-text="No se econtro ningún resultado"
         >
          <v-progress-linear v-show="progressBar" slot="progress" color="#1A5276" indeterminate></v-progress-linear>
          <template v-slot:[`item.actions`]="{item}">
            <v-btn
              small
              text
              fab
              color="#1A5276"
              v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
              @click="editar(item)"
            >
            <v-icon>edit</v-icon>
            </v-btn>
          </template>
         </v-data-table>
       </v-card-text>
     </v-card>
   </v-container>
  <v-overlay 
  :value="overlay" 
  :opacity="opacity">
  <v-progress-circular
    indeterminate  
    size="200"
    color="#1A5276"
    width="15"
  >
  </v-progress-circular>
  </v-overlay>
 </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState} from 'vuex'
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
  name: 'SiFrontendModelos',

  data() {
    return {
      titulo: -1,
      overlay:false,
      opacity:0,
      botones:null,
      editedIndex: -1,
      datos:true,
      btnGuardar:false,
      disabled:true,
      loader:null,
      search:'',
      editedItem:{
        nombre_modelo:'',
        usuario:''
      },
      progressBar: true,
      verificarModeloCompra:{},
      headers:
      [
        {text:'Modelo', value:'nombre_modelo'},
        {text:'Editar', value:'actions', sortable:false}
      ],
      desserts:[]
    };
  },

  watch: {
    loader () {
      const l = this.loader
      this[l] = !this[l];
      setTimeout(() =>(this[l] = false), 1000)
      this.loader = null
    }
  },

  computed: {
    ...mapState(['loginDatos','rolesUsuarios']),
    formTitulo(){
      return this.titulo === -1 ? 'modelos' : ''
    },

    permisoDesactivar () { 
      return this.loginDatos
    },
  },

  mounted() {
    this.informacion()
  },

  methods: {
    informacion:function() {
      const codigo_despacho = localStorage.getItem('codigo_despacho');
      if (!codigo_despacho) {
      this.$router.push({path:'/'})
      } 
      this.loginDatos.codigo_despacho = codigo_despacho
      this.mostrarModelos()
      
    },

    
    salir:function(){
      this.overlay = true
      setTimeout(() => {
          this.overlay = false
          this.$router.push({path:'/perfil'});
      }, 
          3000
      )
    },

    async mostrarModelos(){
      this.datos = true
      const respuesta = await API.get('modelos')
      this.desserts = respuesta.data.data
      this.datos = false
      return
    },

    async editar(item){
      const respuesta = await API .post('verificar_modelo_existe_detalle_compra/' + item.id_modelo)
      this.verificarModeloCompra = respuesta.data.mensaje
      if (respuesta.data.ok == true) {
        Swal.fire({
          icon:'error',
          title: this.verificarModeloCompra,
          showConfirmButton:false,
          timer:1500
        })
      } else {
        this.overlay = true
        setTimeout(() =>{
          this.overlay     = false
          this.editedIndex = this.desserts.indexOf(item)
          this.editedItem  = Object.assign({}, item)
          this.disabled    = false
        },3000)
      }
    },

    limpiar(){
      this.$refs.validacion.resetValidation()
      this.$refs.validacion.reset()
      this.disabled = true
    },

    guardar(){
      if (this.$refs.validacion.validate()) {
        this.loader = 'btnGuardar'
        const guardar = async () => {
          try {
            this.editedItem.usuario = this.loginDatos.fk_usuario
            const respuesta = await API.put('editar_modelo', this.editedItem)
            if (respuesta.data.ok == true) {
              if (respuesta.data.existeModelo) {
                 this.mensajeErrorExisteModelo(respuesta.data.existeModelo)
              } else {
                this.mostrarModelos()
                this.mensajeGuardar(respuesta.data.aprobado)
                this.limpiar()
              }
             
            } else if (respuesta.data.ok == false) {
              this.mensajeError(respuesta.data.errorModifica)
            }
          } catch (error) {
            if (error) {
              Swal.fire({
                icon:'error',
                title:'Hubo un error consulte con el administrador del sistema.',
                showConfirmButton:false,
                timer:1500
              })
            }
          }
        }
        return guardar()
      }
    },

    mensajeGuardar:function(aprobado){
      Swal.fire({
        icon:'success',
        title:'!Genial',
        text:aprobado,
        showConfirmButton:false,
        timer:2000
      })
    },

    mensajeError:function(errorModifica){
      Swal.fire({
        icon:'error',
        title:errorModifica,
        showConfirmButton:false,
        timer:1500
      })
    },

    mensajeErrorExisteModelo:function(existeModelo){
      Swal.fire({
        icon:'error',
        title:existeModelo,
        showConfirmButton:false,
        timer:1500
      })
    }
  },
};
</script>
<style>
#cabeceraTitulo{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

.my-input input{
  text-transform: uppercase;
}

#titulo{
  color: #1A5276;
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  font-size: 15px;  
}
</style>