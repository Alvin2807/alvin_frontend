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
            <v-btn
              color="#1A5276" 
              outlined
              text
              class="elevation-0"
              @click="abrirModalArticulo()"
            >
              <v-icon>create</v-icon>
              crear artículo
            </v-btn>
            <v-spacer></v-spacer>
            <v-col
              cols="3"
              sm="3"
            >
              <v-text-field
                  v-model="search"
                  label="Buscar por código y artículo"
                  single-line
                  dense
                  hide-details
                  clearable
                  class="caption"
                  color="#1A5276"  
                  placeholder="Buscar por código y artículo"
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
          no-data-text="No se encontro ningún artículo para mostrar"
          :footer-props="{itemsPerPageText: 'Artículos por páginas'}"
          :loading="datos"
          loading-text="Cargando artículo Por favor espere..."
          no-results-text="No se econtro ningún resultado"
        >
        <template v-if="!datos" v-slot:[`item.actions`]="{ item }">
              <v-btn
                class="mx-3"
                small
                text
                fab
                color="#1A5276"
                v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                v-show="ocultarBtn"
                @click="editarArticulo(item)"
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
    <v-dialog
      v-model="dialog"
      transition="fab-transition"
      max-width="1200px"
      persistent
    >
    <CrearArticulos :ordenArticulo="2" @cerrarModalArticulo='cerrarModalArticulo()' @mostrarArticulos='mostrarArticulos()'></CrearArticulos>
    </v-dialog> 

    <v-dialog
      v-model="dialogEditar"
      transition="fab-transition"
      max-width="1200px"
      persistent
    >
      <v-card>
        <v-toolbar class="elevation-0" id="cabeceraModal">
          <div class="text-left">
              <h3 id="titulo">EDITAR ARTÍCULO</h3>
          </div>
            <v-spacer></v-spacer>
            <v-btn
              text
              sm
              fab
              @click="cerrarModalEditar()"
            >
            x
            </v-btn>
        </v-toolbar>
        <v-card-text>
          <v-form ref="validacion">
             <span id="campoObligarorio">Campos obligatorios</span>
            <v-row class="mt-3">
              <v-col
                cols="12"
                sm="3"
              >
              <v-text-field
                  v-model="editedItem.codigo"
                  label="Código de artículo*"
                  color="#1A5276"
                  class="caption"  
                  autocomplete="off" 
                  type="number"
                  dense
                  :rules="$rules.required"
              >
              </v-text-field>
              </v-col>
              <v-col
                cols="12"
                sm="6"
              >
              <v-text-field
                  v-model="editedItem.descripcion"
                  label="Descripción del artículo*"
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
              <v-col
                cols="12"
                sm="3"
              >
                <v-autocomplete
                    v-model="editedItem.requiere_activo"
                    :items="requiereActivos"
                    item-text="descripcion"
                    item-value="valor"
                    label="Elegir si requiere activo *"
                    color="#1A5276"
                    dense
                    maxlength="2"
                    class="caption my-input"
                    autocomplete="off"
                    no-data-text="No hay datos disponibles"
                    :rules="$rules.required"
                >
                </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="3"
              >
              <v-autocomplete
                  v-model="editedItem.fk_marca"
                  :items="marcas"
                  item-text="nombre_marca"
                  item-value="id_marca"
                  label="Elija una marca"
                  color="#1A5276"
                  dense
                  class="caption my-input"
                  autocomplete="off"
                  no-data-text="No hay datos disponibles"
                  @change="mostrarModelosArticulos(editedItem.fk_marca)"
              >
              </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="3"
              >
                <v-autocomplete
                    v-model="editedItem.fk_modelo"
                    :items="modelos"
                    item-text="nombre_modelo"
                    item-value="id_modelo"
                    label="Elija un modelo"
                    color="#1A5276"
                    dense
                    type="text"
                    class="caption my-input"
                    autocomplete="off"
                    no-data-text="No hay datos disponibles"
                >
                </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="6"
              >
              <v-autocomplete
                  v-model="editedItem.fk_categoria"
                  :items="categorias"
                  item-text="descripcion"
                  item-value="id_categoria"
                  label="Elija una categoría"
                  color="#1A5276"
                  dense
                  autocomplete="off"
                  class="caption my-input"
                  @change="mostrarGruposArticulos(editedItem.fk_categoria, true)"
                  no-data-text="No hay datos disponibles"
              >
              </v-autocomplete>
              </v-col>
              <v-col 
                cols="12"
                sm="6"
              >
              <v-autocomplete
                  v-model="editedItem.fk_grupo"
                  :items="grupos"
                  item-text="grupo"
                  item-value="id_grupo"
                  label="Elija un grupo"
                  color="#1A5276"
                  dense
                  class="caption my-input"
                  autocomplete="off"
                  no-data-text="No hay datos disponibles"
                  @change="mostrarSelectSubGrupos(editedItem.fk_grupo)"
              >
              </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="6"
              >
              <v-autocomplete
                  v-model="editedItem.fk_sub_grupo"
                  :items="subgrupos"
                  item-text="subgrupo"
                  item-value="id_sub_grupo"
                  label="Elija un subgrupo"
                  color="#1A5276"
                  maxlength="100"
                  dense
                  class="caption my-input"
                  autocomplete="off"
                  no-data-text="No hay datos disponibles"
              >
              </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="12"
              >
              <v-autocomplete
                  v-model="editedItem.fk_tipo_uso"
                  :items="tipoUsos"
                  item-text="tipo_uso"
                  item-value="id_tipo_uso"
                  label="Tipo de uso*"
                  color="#1A5276"
                  dense
                  class="caption my-input"
                  autocomplete="off"
                  no-data-text="No hay datos disponibles"
                  :rules="$rules.required"
              >
              </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="4"
              >
              <v-autocomplete
                v-model="editedItem.fk_unidad_medida"
                :items="unidadM"
                item-text="medida"
                item-value="id_unidad_medida"
                label="Elija una medida*"
                color="#1A5276"
                dense
                class="caption my-input"
                autocomplete="off"
                no-data-text="No hay datos disponibles"
                :rules="$rules.required"
              >
              </v-autocomplete>
              </v-col>
              <v-col
                cols="12"
                sm="6"
                md="2"
              >
              <v-text-field
                  v-model="editedItem.cantidad_minima"
                  label="Cantidad miníma*"
                  color="#1A5276"
                  maxlength="100"
                  dense
                  class="caption my-input"
                  autocomplete="off"
                  type="number"
                  min="1"
                  :rules="numberRule"
              >
              </v-text-field>
              </v-col>
              <v-col
                cols="12"
                sm="2"
              >
              <v-text-field
                  v-model="editedItem.garantia"
                  label="Garantía "
                  color="#1A5276"
                  maxlength="3"
                  dense
                  type="number"
                  class="caption my-input"
                  autocomplete="off"
                  min="1"
                  :rules="numberRule"
              >
              </v-text-field>
              </v-col>
              <v-col
                cols="12"
                sm="6"
                md="4"
              >
                <v-autocomplete
                    v-model="editedItem.periodo_grantia"
                    label="Periodo de garantía*"
                    :items="periodoGarantias"
                    item-text ="descripcion"
                    item-value = "valor"
                    color="#1A5276"
                    maxlength="1"
                    dense
                    type="text"
                    class="caption my-input"
                    autocomplete="off"
                    min="1"
                    :rules="editedItem.garantia !== '' ? $rules.required : []"
                    no-data-text="No hay datos disponibles"
                >
                </v-autocomplete>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
              color="red"
              class="elevation-0 white--text"
              @click="limpiar()"
          >
            limpiar
          </v-btn>
          <v-btn
              color="#1A5276"
              class="elevation-0 white--text"
              :loading="btnGuardar"
              @click="guardar()"
          >
              guardar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
   
 </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState} from 'vuex'
import API from '@/api'
import CrearArticulos from '../components/CrearArticulos'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
  name: 'SiFrontendArticulos',
  components: {
    CrearArticulos
  },

  data() {
    return {
      titulo: -1,
      editedIndex: -1,
      btnGuardar:false,
      opacity:0,
      overlay:false,
      loader:null,
      search:'',
      datos:true,
      ocultarBtn:true,
      dialog:false,
      dialogEditar:false,
      verificaArticuloCompra:{},
       headers: 
       [
        {text: 'Código',value: 'codigo'},
        { text: 'Descripción', value: 'descripcion'},
        { text: 'Marca', value: 'marca',filterable:false },
        { text: 'Modelo', value: 'modelo',filterable:false },
        { text: 'Stock', value: 'cantidad_stock', filterable:false},
        { text: 'Cant. mínima', value: 'cantidad_minima',filterable:false},
        { text: 'Cant. pedida', value: 'cantidad_pedida',filterable:false},
        { text: 'Editar', value: 'actions', sortable: false},
      ],
      desserts:[],
      modelos:[],
      marcas:[],
      categorias:[],
      grupos:[],
      subgrupos:[],
      tipoUsos:[],
      unidadM:[],
      editedItem:
        {
          codigo:'',
          descripcion:'',
          fk_categoria:'',
          fk_marca:'',
          fk_modelo:'',
          fk_grupo:'',
          fk_tipo_uso:'',
          fk_unidad_medida:'',
          cantidad_minima:'',
          garantia:'',
          usuario:'',
          requiere_activo:'',
          periodo_grantia:''
      },
      requiereActivos:
      [
        {descripcion:'SI', valor:'SI'},
        {descripcion:'NO', valor:'NO'}
      ],
      numberRule: 
      [
        value => !!value || 'Campo obligatorio.',
        v => v > 0 || 'El valor debe ser mayor a cero'
      ],
      periodoGarantias:
      [
        {valor:'Días',  descripcion:'Días'},
        {valor:'Años',  descripcion:'Años'},
        {valor:'Meses', descripcion:'Meses'}
      ],

    };
  },

  watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 1000)

        this.loader = null
      },
  },

  computed: {
    ...mapState(['loginDatos','rolesUsuarios']),
    formTitulo () {
      return this.titulo === -1 ? 'artículos' : ''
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
      this.mostrarArticulos()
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

    async mostrarArticulos () { 
      this.datos = true
      const respuesta = await API.get('articulos')
      this.desserts = respuesta.data.data
      this.datos = false
      return;
    },

    async traerTipoUsos () { 
      const respuesta = await API.get('mostrarTipoUsos')
      this.tipoUsos = respuesta.data.data
      return
    },

    async  mostrarMarcasArticulos () {
      const response = await API .get('marcas')
      this.marcas = response.data.data
      return
    },

    async mostrarCategoria () { 
      const respuesta = await API.get('categorias')
      this.categorias = respuesta.data.data
      return
    },

    async traerUnidadMedidas () { 
      const response = await API .get('unidad_de_medidas')
      this.unidadM = response.data.data
      return
    }, 

    editarArticulo (item) {
      //verificar si existe el articulo en orden de compra
      API.post('verifica_si_el_articulo_tiene_detalle_de_compra/' + item.id_articulo)
      .then(respuesta=>{
       this.verificaArticuloCompra = respuesta.data.mensajeVerificar
        if (respuesta.data.ok) {
          Swal.fire({
            icon: 'error',
            title:  this.verificaArticuloCompra,
            showConfirmButton: false,
            timer: 1500
          })
        } else {
          this.overlay = true
          setTimeout(() => { 
            this.overlay = false
            this.mostrarMarcasArticulos()
            this.mostrarCategoria()
            this.traerTipoUsos()
            this.traerUnidadMedidas()
            this.mostrarModelosArticulos(item.fk_marca)
            this.mostrarSelectSubGrupos(item.fk_grupo)
            this.mostrarGruposArticulos(item.fk_categoria)
            this.dialogEditar = true
            this.editedIndex = this.desserts.indexOf(item)
            this.editedItem = Object.assign({}, item)
          
          }, 3000)
        }
        
      })
        
    },

    abrirModalArticulo:function(){
      this.overlay = true
      setTimeout(() => { 
        this.overlay = false
        this.dialog  = true
      }, 3000)
    },

    cerrarModalArticulo:function(){
      this.dialog = false
    },

    cerrarModalEditar: function () {
      this.dialogEditar = false
    },

    mostrarModelosArticulos: function(fk_marca) { 
     if (fk_marca !==null) {
      API 
      .get('selectModelos/' + fk_marca)
      .then(respuesta =>this.modelos = respuesta.data.data)     
      } else { 
          this.editedItem.modelos = null 
          this.modelos = []
          return
      }
    },

    mostrarGruposArticulos: function (fk_categoria, limpiar = false) {
      if (!fk_categoria) return
        API 
        .get('selectGrupos/' + fk_categoria)
        .then(respuesta =>this.grupos = respuesta.data.data)
        if (limpiar) {
            this.subgrupos = []
            this.grupos= []
            return
        }
    },

    mostrarSelectSubGrupos: function(fk_grupo) { 
      if (fk_grupo !==null) {
        API 
        .get('selectSubGrupos/' + fk_grupo)
        .then(respuesta =>{
        this.subgrupos = respuesta.data.data;
        })
          
      } else { 
          this.editedItem.fk_grupo = null
      }
    },   

    guardar: function() {
      if (this.$refs.validacion.validate()) {
        this.loader = 'btnGuardar'
        this.editedItem.usuario = this.loginDatos.fk_usuario
        API
        .put('editar_articulo', this.editedItem)
        .then(respuesta=>{
          if (respuesta.data.ok) {
            this.mostrarArticulos()
            this.mensajeEditarArticulo(respuesta.data.mensajeEdicion)
            this.dialogEditar = false
          } else if (respuesta.data.ok == false) {
            this.mensajeErrorEdicion(respuesta.data.errorEdicion) || this.mensajeErrorEdicion(respuesta.data.errorCodigo)
          }
        })
      }
    },

    limpiar:function(){
      this.$refs.validacion.resetValidation()
      this.$refs.validacion.reset()
    },

    mensajeEditarArticulo: function (mensajeEdicion) { 
      Swal.fire( 
        { 
            icon:'success',
            title:'Genial!',
            text: mensajeEdicion,
            showConfirmButton:false,
            timer:2000
        }
      )
    },

    mensajeErrorEdicion: function (errorEdicion) { 
      Swal.fire({
          icon: 'error',
          title: errorEdicion,
          showConfirmButton: false,
          timer: 1500
      })
    },

    mensajeErrorCodigo: function (errorCodigo) { 
      Swal.fire({
          icon: 'error',
          title: errorCodigo,
          showConfirmButton: false,
          timer: 1500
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
