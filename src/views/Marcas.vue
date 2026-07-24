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
         <v-form ref="validacion">
           <v-row>
            <v-col
              cols="12"
              sm="3"
            >
            <v-text-field
                v-model="editedItem.nombre_marca"
                label="Marca*"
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
                sm
                outlined
                class="elevation-0"
                :loading="btnRegistrar"
                :disabled="disabledRegistrar"
                @click="registrar()"
              >
              registrar
              </v-btn>
              <v-btn
                color="#1A5276"
                sm
                outlined
                class="elevation-0"
                :loading="btnGuardar"
                :disabled="disabled"
                @click="guardar()"
              >
              guardar
              </v-btn>
              <v-btn
                color="#1A5276"
                sm
                outlined
                class="elevation-0"
                @click="limpiar()"
              >
              limpiar
              </v-btn>
            </v-btn-toggle>
           </v-row>
         </v-form>
         <v-data-table
          :headers="headers"
          :items="desserts"
          class="elevation-0"
          :items-per-page="10"
          :search="search"
          no-data-text="No se encontro resultado para mostrar"
          :footer-props="{itemsPerPageText: 'Marcas por páginas'}"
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
            <v-btn
              small
              text
              fab
              color="primary"
              v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
              @click="addModelo(item)"
            >
              <v-icon>add</v-icon>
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
  <v-dialog
    v-model="dialog"
    transition="fab-transition"
    max-width="600px"
    persistent
  >
    <v-card>
      <v-toolbar class="elevation-0" id="cabeceraModal">
        <div class="text-left">
            <h3 id="titulo">{{formTituloDialog.toUpperCase()}}</h3>
        </div>
        <v-spacer></v-spacer>
        <v-btn
            text
            sm
            fab
            @click="cerrarModalMarca()"
        >
        X
        </v-btn>
      </v-toolbar>
      <v-card-text>
        <v-form ref="validarModelo">
          <span class="font-weight-medium">Marca:
             {{datosModelo.nombre_marca}}
          </span>
          <v-row class="mt-3">
            <v-tooltip right>
              <template v-slot:activator="{on,attrs}">
                <v-btn
                  color="#1A5276"
                  sm
                  text
                  fab
                  v-on="on"
                  v-bind="attrs"
                  class="elevation-0 mx-3"
                  @click="agregarModelo()"
                >
                <v-icon>add</v-icon>
                </v-btn>
              </template>
                <span>Agregar modelo</span>
            </v-tooltip>
      
          </v-row>
          <div
            v-for="(modelo, index) in datosModelo.modelos" 
            v-bind:key="modelo + index"
          >
            <v-row class="mt-2">
              <v-col
                  cols="12"
                  sm="12"
                >
                <v-text-field
                    v-model="modelo.nombre_modelo"
                    label="Modelo*"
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
              <div v-if="index">
                <v-tooltip right>
                  <template v-slot:activator="{on,attrs}">
                    <v-btn
                      color="red"
                      text
                      v-on="on"
                      v-bind="attrs"
                      class="elevation-0"
                      @click="quitar()"
                    >
                      <v-icon>remove</v-icon>
                    </v-btn>
                  </template>
                  <span>Eliminar de la lista</span>
                </v-tooltip>
              </div>
            </v-row>
          </div>
        </v-form>
      </v-card-text>
       <v-card-actions>
         <v-spacer></v-spacer>
        <v-btn-toggle
          v-model="botonesModal"
        >
        <v-btn
          color="#1A5276"
          sm
          class="elevation-0 white--text"
          :loading="btnRegistrarModelo"
          @click="registrarModelo()"
        >
        registrar
        </v-btn>
        </v-btn-toggle>
      </v-card-actions>
    </v-card>

  </v-dialog>
 </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
import API from '@/api'
export default {
  name: 'SiFrontendMarcas',

  data() {
    return {
      titulo: -1,
      opacity:0,
      overlay:false,
      dialog: false,
      botones:null,
      botonesModal:null,
      btnRegistrarModelo:false,
      datos:true,
      loader:null,
      editedItndex:-1,
      disabled:true,
      btnRegistrar:false,
      btnGuardar:false,
      disabledRegistrar:false,
      existeMarca:{},
      search:'',
      progressBar: true,
      editedItem:{
        nombre_marca:'',
        usuario:''
      },
      datosModelo:{
        id_marca:'',
        nombre_marca:'',
        usuario:'',
        modelos:[
          {
            nombre_modelo:''
          }
        ]
      },
      headers: 
      [
        {text: 'Marca',  value: 'nombre_marca'},
        {text: 'Editar/Agregar Modelo', value: 'actions', sortable: false},
      ],
      desserts: [],
      marcaExisteCompra:{}
    };
  },

  watch: {
    loader () {
      const l = this.loader
      this[l] = !this[l]
      setTimeout(() => (this[l] = false), 1000)
      this.loader = null
    }
  },

  computed: {
    ...mapState(['loginDatos','rolesUsuarios']),

    formTitulo(){
      return this.titulo === -1 ? 'marcas' : ''
    },

    formTituloDialog(){
      return this.titulo === -1 ? 'registrar modelo' : ''
    },

    permisoDesactivar () { 
      return this.loginDatos
    },
  },

  mounted() {
    this.informacion();
  },

  methods: {
    informacion:function() {
      const codigo_despacho = localStorage.getItem('codigo_despacho');
      if (!codigo_despacho) {
      this.$router.push({path:'/'})
      } 
      this.loginDatos.codigo_despacho = codigo_despacho
      this.mostrarMarcas()
    },

    salir:function(){
      this.overlay = true
      setTimeout(() => {
          this.overlay = false
          this.$router.push({path:'/inicio'});
      }, 
          3000
      )
    },

    addModelo(item){
      this.overlay = true
      setTimeout(() => {
        this.overlay = false
        this.dialog  = true
        this.datosModelo.id_marca     = item.id_marca
        this.datosModelo.nombre_marca = item.nombre_marca
        this.datosModelo.modelos.length = 1
        this.limpiar()
      },3000)
    },

    async mostrarMarcas(){ 
      this.datos = true
      const respuesta = await API.get('marcas')
      this.desserts = respuesta.data.data
      this.datos = false
      return
    
    },

    registrar: function(){
      if (this.$refs.validacion.validate()) {
          const registrarDatos = async () => {
          try {
            this.loader = 'btnRegistrar'
            this.editedItem.usuario = this.loginDatos.fk_usuario
            const respuesta = await API.post('marcas', this.editedItem);
            if (respuesta.data.ok == true) {
              if (respuesta.data.existeMarcaRegistro) {
                this.mensajeErrorMarcaExiste(respuesta.data.existeMarcaRegistro)
              } else {
                this.mostrarMarcas()
                this.mensajeRegistro(respuesta.data.mensaje)
                this.limpiar();
              }
             
            } else if (respuesta.data.ok == false) {
              this.mensajeError(respuesta.data.errorRegistro)
            }
          } catch (error) {
            if (error) {
              Swal.fire
              ({
                icon:'error',
                title: 'Hubo un error consulte con el administrador del sistema',
                showConfirmButton:false,
                timer:1500
              })
            }
          }
          
        }
          return registrarDatos();
        }
    },

    mensajeRegistro:function(mensaje){
      Swal.fire
      ({
        icon:'success',
        title: '!Genial',
        text:mensaje,
        showConfirmButton:false,
        timer:2000
      })
    },

    mensajeError:function(errorRegistro){
      Swal.fire({
        icon:'error',
        title:errorRegistro,
        showConfirmButton:false,
        timer: 1500
      })
    },

    limpiar: function(){
      this.$refs.validacion.resetValidation()
      this.$refs.validacion.reset()
      this.disabled = true
      this.disabledRegistrar = false
    },

    limpiarModelo(){
      this.$refs.validarModelo.resetValidation()
      this.$refs.validarModelo.reset()
    },

    async editar(item) {
      const respuesta = await API.post('verificar_si_la_marca_existe_detalle_de_compra/' + item.id_marca)
      this.marcaExisteCompra = respuesta.data.existe;
      if (respuesta.data.ok == false) {
        Swal.fire({
          icon: 'error',
          title: this.marcaExisteCompra,
          showConfirmButton:false,
          timer:1500
        })
      } else {
        this.overlay   =true
        setTimeout(()  => {
          this.overlay = false
          this.editedItndex = this.desserts.indexOf(item)
          this.editedItem   = Object.assign({}, item)
          this.disabled = false
          this.disabledRegistrar = true
        }, 
          3000
        )
      }
      return 
    },

    guardar(){
      if (this.$refs.validacion.validate()) {
        this.loader = 'btnGuardar'
        const guardarDatos = async () => {
          try {
            this.editedItem.usuario = this.loginDatos.fk_usuario
            const respuesta = await API .put('editar_marca', this.editedItem)
            if (respuesta.data.ok == true) {
              if (respuesta.data.existeMarca) {
                this.mensajeExisteMarca(respuesta.data.existeMarca)
              } else {
                this.mostrarMarcas()
                this.mensajeGuardarDatos(respuesta.data.aprobado) 
                this.limpiar()
              }
            } else if (respuesta.data.ok == false) {
              this.mensajeErrorModifica(respuesta.data.errorModifica)
            }
          } catch (error) {
            if (error) {
              Swal.fire({
                icon:'error',
                title:'Hubo un error consulte con el administrador del sistema',
                showConfirmButton:false,
                timer:1500
              })
            }
          }
        }
          return guardarDatos()
        }
    },

    mensajeGuardarDatos: function(aprobado){
      Swal.fire({
        icon:'success',
        title: '!Genial',
        text: aprobado,
        showConfirmButton:false,
        timer:2000
        
      })
    },

    mensajeErrorModifica:function(errorModifica){
      Swal.fire({
        icon:'error',
        title:errorModifica,
        showConfirmButton:false,
        timer:1500
      })
    },

    cerrarModalMarca() {
      this.dialog = false
      this.limpiar()
      this.limpiarModelo()
    },

    agregarModelo(){
      this.datosModelo.modelos.push({
        nombre_modelo:''
      })
    },

    quitar(){
      this.datosModelo.modelos.splice(this.editedItndex, 1)
    },

    registrarModelo(){
      if (this.$refs.validarModelo.validate()) {
        this.loader = 'btnRegistrarModelo'
        this.datosModelo.usuario = this.loginDatos.fk_usuario
        const registrarModelo = async () => {
          try {
            const respuesta = await API .post('modelos', this.datosModelo)
            if (respuesta.data.ok == true) {
              if (respuesta.data.existeModelo) {
                this.dialog = true
                this.mensajeErrorExiste(respuesta.data.existeModelo)
              } else {
                this.dialog = false
                this.mensajeRegistrarModelo(respuesta.data.registroModelo)
                this.$router.push({path:'/modelos'})
              }
            
            } else if (respuesta.data.ok == false) {
              Swal.fire({
                icon:'error',
                title: respuesta.data.errorModelo,
                showConfirmButton:false,
                timer:1500
              })  
            }
          } catch (error) {
            if (error) {
              Swal.fire({
                icon:'error',
                title:'Hubo un error consulte con el administrador del sistema',
                showConfirmButton:false,
                timer:1500
              })
            }
          }
        }
        return registrarModelo()
      }
    },

    mensajeRegistrarModelo:function(registroModelo){
      Swal.fire({
        icon:'success',
        title:'!Genial',
        text: registroModelo,
        showConfirmButton:false,
        timer:2000
      })
    },

    mensajeErrorExiste:function(existeModelo){
      Swal.fire({
        icon:'error',
        title: existeModelo,
        showConfirmButton:false,
        timer:2000
      })
    },

    mensajeErrorMarcaExiste:function(existeMarcaRegistro){
       Swal.fire
       ({
        icon:'error',
        title:existeMarcaRegistro,
        showConfirmButton:false,
        timer:1500
      })
    },

    mensajeExisteModelo:function(existeModelo){
      Swal.fire({
        icon:'error',
        title:existeModelo,
        showConfirmButton:false,
        timer:1500
      })
    },

    mensajeExisteMarca:function(existeMarca){
      Swal.fire({
        icon:'error',
        title:existeMarca,
        showConfirmButton:false,
        timer:1500
      })
    },

    

  },
};
</script>

<style>
  .custom-loader {
    animation: loader 1s infinite;
    display: flex;
  }

#cabeceraTitulo{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

.my-input input{
  text-transform: uppercase;
}

#cabeceraModal{
  padding: 1px;
  border-right: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

#campoObligarorio{
  font-family: "Trebuchet MS", Helvetica, sans-serif;  
  font-size: 15px;
  color: black; 
}

</style>