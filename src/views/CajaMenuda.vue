<template>
  <v-app>
    <v-container>
      <v-stepper
        v-model="formulario"
        vertical
        class="elevation-0"
        v-if="!buscando && !mensaje"
      >
        <v-toolbar class="elevation-0"  id="cabecera">
            <div class="text-center">
              <h3 id="titulo">{{tituloFormulario.toUpperCase()}}</h3>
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
        <v-toolbar class="elevation-0">
          <v-spacer></v-spacer>
          <v-btn-toggle v-model="botonRegistrar">
            <v-btn
              color="#1A5276"
              text
              class="elevation-0"
              outlined
              :loading="btnRegistrar"
              @click="registrar()"
            >
              registrar
            </v-btn>
          </v-btn-toggle>
          
        </v-toolbar>
        <v-stepper-step
          :complete="formulario > 1"
          step="1"
          color="#1A5276"
        >
          <h3 id="datosFormulario">Datos Generales</h3>
        </v-stepper-step>

        <v-stepper-content step="1">
          <span id="campoObligario">Campos requeridos*</span>
          <v-alert
            dense
            type="error"
            v-if="verifivarNota"
          >
            El número de nota <strong>{{editedItem.no_nota.toUpperCase()}}</strong> existe.
          </v-alert>
          <v-alert
            dense
            type="error"
            v-if="verificarCaja"
          >
            El número de caja menuda <strong>{{editedItem.no_caja_menuda.toUpperCase()}}</strong> existe.
          </v-alert>
        
          <v-card class="elevation-0">
            <v-form ref="validarDatosGenerales">
              <v-row class="mt-3">
                <v-col
                  cols="12"
                  sm="3"
                    >
                      <v-text-field
                        v-model="editedItem.no_caja_menuda"
                        type="text"
                        color="#1A5276"
                        label="N° de caja menuda*"
                        class="caption my-input"
                        maxlength="20"
                        dense
                        autocomplete="off"
                        :counter="20"
                        hint="Ejemplo: PGN-DIMP-NO-001-1991"
                        :rules="rulesCajaMenuda"
                        @input="mostrarCajaMenuda(editedItem.no_caja_menuda)"
                      >
                      </v-text-field>
                </v-col>
                <v-col
                    cols="12"
                    sm="6"
                    md="3"
                  >
                    <v-text-field
                      v-model="editedItem.no_nota"
                      type="text"
                      color="#1A5276"
                      maxlength="20"
                      label="N° de nota*"
                      dense
                      class="caption my-input"
                      autocomplete="off"
                      :counter="20"
                      :rules="rulesNotas"
                      hint="Ejemplo: PGN-DIMP-ST-001-1991"
                      @input="verificarNotaExiste(editedItem.no_nota)"
                    >
                    </v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    sm="6"
                    md="2"
                  >
                    <v-menu
                      v-model="menuFechaNota"
                      :close-on-content-click="false"
                      :nudge-left="90"
                      transition="fab-transition"
                      offset-y
                      min-width="auto"
                    >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field
                          v-model="fecha_nota"
                          label="Fecha de nota*"
                          prepend-inner-icon="mdi-calendar"
                          readonly
                          v-bind="attrs"
                          v-on="on"
                          dense
                          color="#1A5276"
                          class="caption my-input"
                          :rules="$rules.required"
                        >
                        </v-text-field>
                      </template>
                      <v-date-picker
                        v-model="editedItem.fecha_nota"
                        @input="menuFechaNota = false + desabilitarFactura()"
                        color="#1A5276"
                        locale="es"
                        class="caption"  
                        :max="nowDate"
                      ></v-date-picker>
                    </v-menu>
                </v-col>
                <v-col
                    cols="12"
                    sm="2"
                  >
                  <v-text-field
                    v-model="editedItem.no_factura"
                    type="text"
                    color="#1A5276"
                    maxlength="50"
                    label="N° de factura"
                    class="caption my-input"
                    dense
                    autocomplete="off"
                    :rules="$rules.required"
                  >
                  </v-text-field>
                </v-col>
                <v-col
                    cols="12"
                    sm="2"
                  >
                    <v-menu
                        v-model="menuFechaFactura"
                        :close-on-content-click="false"
                        :nudge-left="90"
                        transition="fab-transition"
                        offset-y
                        min-width="auto"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        v-model="fecha_factura"
                        label="Fecha de factura"
                        prepend-inner-icon="mdi-calendar"
                        readonly
                        v-bind="attrs"
                        v-on="on"
                        color="#1A5276"
                        class="caption my-input"
                        dense
                        :disabled="disabledFechaFactura"
                        :rules="$rules.required"
                      >
                      </v-text-field>
                    </template>
                    <v-date-picker
                      v-model="editedItem.fecha_factura"
                      @input="menuFechaFactura = false"
                      color="#1A5276"
                      locale="es"
                      class="caption my-input"
                      :min="editedItem.fecha_nota"  
                      :max="nowDate"
                    >
                    </v-date-picker>
                    </v-menu>
                  </v-col>
                  <v-col 
                    cols="12"
                    sm="12"
                  >
                    <v-autocomplete
                      v-model="editedItem.fk_solicitado"
                      :items="despacho"
                      item-text="descripcion"
                      item-value="codigo"
                      dense
                      label="Solicitado por*"
                      class="caption my-input"
                      color="#1A5276"
                      no-data-text="No hay datos disponibles"
                      autocomplete="off"
                      :rules="$rules.required"
                      @change="traerLocalizaciones()"
                    >
                    </v-autocomplete>
                  </v-col>

                  <v-col 
                      cols="12"
                      sm="4"
                    >
                    <v-autocomplete
                      v-model="editedItem.fk_seccion"
                      :items="departamentos"
                      item-text="departamento"
                      item-value="id_seccion"
                      color="#1A5276"
                      maxlength="80"
                      label="Departamento interno*"
                      type="text" 
                      class="caption my-input" 
                      autocomplete="off" 
                      no-data-text="No hay datos disponibles"
                      :rules="$rules.required"
                      dense
                    >
                    </v-autocomplete>
                  </v-col> 
                  <v-col 
                        cols="12"
                        sm="6"
                        md="4"
                      >
                        <v-autocomplete
                          v-model="editedItem.solicitado_por"
                          :items="empleados"
                          item-text="nombre_empleado"
                          item-value="nombre_empleado"
                          dense
                          label="Nombre del solicitante*"
                          class="caption my-input"
                          color="#1A5276"
                          no-data-text="No hay datos disponibles"
                          autocomplete="off"
                          :rules="$rules.required"
                        ></v-autocomplete>
                  </v-col>

                  <v-col 
                    cols="12"
                    sm="4"
                  >
                    <v-autocomplete
                      v-model="editedItem.aprobado_por"
                      :items="empleadosAprobado"
                      item-text="nombre_empleado"
                      item-value="nombre_empleado"
                      dense
                      label="Aprobado por*"
                      class="caption my-input"
                      color="#1A5276"
                      no-data-text="No hay datos disponibles"
                      autocomplete="off"
                      :rules="$rules.required"
                      @change="getNombreEmpleado()"
                    >
                    </v-autocomplete>
                  </v-col>

                  <v-col 
                    cols="12"
                    sm="3"
                  >
                    <v-autocomplete
                      v-model="editedItem.fk_proveedor"
                      :items="codigoProveedor"
                      item-text="nombre"
                      item-value="id_proveedor"
                      dense
                      label="Nombre del proveedor*"
                      class="caption my-input"
                      color="#1A5276"
                      autocomplete="off"
                      no-data-text="No hay datos disponibles"
                      :rules="$rules.required"
                      @change="getNombreProveedores()"
                    > 
                    </v-autocomplete>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="2"
                  >
                    <v-text-field
                      v-model="codProveedor"
                      type="text"
                      color="#1A5276"
                      maxlength="100"
                      label="Código proveedor*"
                      class="caption my-input"
                      dense
                      readonly
                      autocomplete="off"
                      :rules="$rules.required"
                    >
                    </v-text-field>
                  </v-col>
                  <v-btn
                    class="elevation-0"
                    color="#1A5276"
                    text
                    @click="crearProveedor()"
                   > <v-icon>create</v-icon>
                     crear proveedor
                  </v-btn>
                  <v-col
                    cols="12"
                    sm="12"
                  >
                    <v-textarea
                        v-model="editedItem.observacion"
                        label="Observación"
                        class="caption"
                        color="#1A5276"
                        hint="La observación solo puede ser menos de 100 caracteres."
                        no-resize
                        rows="2"
                        dense
                        :counter="1000"
                        maxlength="1000"
                        autocomplete="off"
                        clearable
                    >
                    </v-textarea>
                  </v-col>
              </v-row>
            </v-form>
          </v-card>
          <v-btn
            color="#1A5276"
            class="white--text"
            :disabled="btnSiguiente"
            @click="siguiente()"
          >
            siguiente
            <v-icon class="mx-1">skip_next</v-icon>
          </v-btn>
        </v-stepper-content>

        <v-stepper-step
          :complete="formulario > 2"
          step="2"
          color="#1A5276"
        >
          <h3 id="datosFormulario">Detalle de artículos</h3>
        </v-stepper-step>

        <v-stepper-content step="2">
          <v-card class="elevation-0">
            <v-form ref="validarDetalleArticulo">
              <div
                v-for="(articulo, index) in editedItem.articulosCompras" v-bind:key="index + articulo"
              >
                <v-toolbar class="mt-2 elevation-0" style="border-bottom:1px solid black">
                  <h3 class="mt-3 red--black">N° item: {{articulo.no_item}}</h3>
                </v-toolbar>
                <v-row class="mt-3 mx-3 text-sm-body-2 font-weight-medium">
                  <span>Código
                    <p>{{articulo.codigo}}</p>
                  </span>
                  <span class="mx-3">Artículo
                    <p>{{articulo.descripcion}}</p>
                  </span>
                  <span class="mx-3">Marca
                    <p>{{articulo.marca}}</p>
                  </span>
                  <span class="mx-3">Modelo
                    <p>{{articulo.modelo}}</p>
                  </span>
                  <span class="mx-3">Unidad de Medida
                    <p>{{articulo.unidad_medida}}</p>
                  </span>
                   <span class="mx-3">Deposito
                    <p>{{localizaciones.deposito}}</p>
                  </span>
                  <span class="mx-3">Localizacion
                    <p>{{localizaciones.localizacion}}</p>
                  </span>
                  <v-col
                    cols="12"
                    sm="2"
                  >
                    <v-text-field
                      v-model="articulo.refe_proveedor"
                      type="text"
                      color="#1A5276"
                      maxlength="100"
                      label="Referencia de proveedor"
                      class="caption my-input"
                      dense
                      autocomplete="off"
                    >
                    </v-text-field>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="1"
                  >
                    <v-text-field
                      v-model="articulo.cantidad_pedida"
                      type="number"
                      color="#1A5276"
                      maxlength="100"
                      label="Cantidad*"
                      class="caption my-input"
                      dense
                      min="1"
                      autocomplete="off"
                      :rules="numberRule"
                      @input="verificarValidacionCantidad(index)"
                     
                    >
                    </v-text-field>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="1"
                  >
                    <v-text-field
                      v-model="articulo.precio"
                      type="number"
                      color="#1A5276"
                      maxlength="100"
                      label="Precio*"
                      class="caption my-input"
                      dense
                      min="0.0.1"
                      autocomplete="off"
                      :rules="numberRule"
                      @input="verificarFormatoPrecio(index)"
                    >
                    </v-text-field>
                  </v-col>
                  <span class="mx-3">Subtotal
                    <p>{{articulo.sub_total}}</p>
                  </span>
                  <span class="mx-3">ITBMS
                    <p>{{articulo.itbms}}</p>
                  </span>
                  <span class="mx-3">Total
                    <p>{{articulo.total}}</p>
                  </span>
                </v-row>
                <v-row>
                  <div>
                    <v-tooltip top>
                      <template v-slot:activator="{on, attrs}">
                          <v-btn 
                            color="#1A5276"
                            text
                            small
                            v-on="on"
                            v-bind="attrs"
                            class="mt-5"
                            @click="deleteFind(index)"
                          >
                            <v-icon class="mx-1" color="red">remove</v-icon>
                            eliminar
                          </v-btn>
                      </template>
                      <span>Quitar de la lista</span>
                    </v-tooltip>
                  </div>
                </v-row>
              </div>
              <v-toolbar class="elevation-0 mt-3" v-if="editedItem.articulosCompras != 0">
                <v-spacer></v-spacer>
                <span class="font-weight-bold">SubTotal
                  <p>$ {{subtotal}}</p>
                </span>
                <span class="font-weight-bold mx-3">ITBMS
                  <p>$ {{itbms}}</p>
                </span>
                <span class="font-weight-bold mx-3">Total
                  <p>$ {{total}}</p>
                </span>
              </v-toolbar>
            </v-form>
            <v-toolbar class="elevation-0 mt-5">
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
              <v-spacer></v-spacer>
              <v-btn-toggle v-model="botones">
                <v-btn
                  color="#1A5276"
                  class="white--text elvation-0"
                  @click="formulario = 1"
                >
                atras
                <v-icon class="mx-1 white--text">skip_previous</v-icon>
                </v-btn>
                <v-btn 
                    color="#1A5276"
                    text
                    md
                    @click="abrirModalArticulo()"
                >
                <v-icon class="mx-1" color="#1A5276">create</v-icon>
                crear artículo
                </v-btn>
              </v-btn-toggle>
            </v-toolbar>

            <v-data-table
              class="mt-3 elevation-0"
              no-data-text="No hay artículos para mostrar"
              :footer-props="{itemsPerPageText: 'Artículos por páginas'}"
              no-results-text="No se econtro ningún resultado"
              :items-per-page="5"
              :headers="headers"
              :items="desserts"
              :search="search"
              :loading="datos"
              loading-text="Cargando por favor espere..."
            >
            <v-progress-linear v-show="progressBar" slot="progress" color="#1A5276" indeterminate></v-progress-linear>
              <template v-slot:[`item.actions`]="{item}">
                <v-tooltip top>
                  <template v-slot:activator="{on,attrs}">
                    <v-btn
                      text
                      small
                      fab
                      v-on="on"
                      v-bind="attrs"
                      color="#1A5276" 
                      @click="elegirArticulo(item)"
                    >
                  <v-icon>add</v-icon>
                    </v-btn>
                  </template>
                  <span>Agregar artículo</span>
                </v-tooltip>
              </template>
            </v-data-table>
          </v-card>
        </v-stepper-content>
      </v-stepper>

      <v-alert 
          dense
          type="info"
          v-if="buscando"
        >
          Buscando...
      </v-alert>
      <v-alert 
        dense
        type="error"
        v-if="!buscando && mensaje"
      >
      No se puede crear una <strong>solicitud</strong> de <strong>orden de compra</strong>, porque no existe ningun<strong> ITBMS activo</strong>
      </v-alert>
    </v-container>
    <v-overlay :value="overlay" :opacity="opacity">
      <v-progress-circular
        indeterminate  
        size="200"
        color="#1A5276"
        width="15"
    >
      </v-progress-circular>
    </v-overlay>
    <v-dialog
      v-model="dialogProveedor"
      transition="fab-transition"
      max-width="1200px"
      persistent
    >
    <CrearProveedores :tipo="2" @cerrarModalProveedor ='cerrarModalProveedor()'  @mostrarProveedor='mostrarProveedor()'></CrearProveedores>
    </v-dialog>

    <v-dialog
      v-model="dialogArticulo"
      transition="fab-transition"
      max-width="1200px"
      persistent
    >
      <CrearArticulos :ordenArticulo="2" @cerrarModalArticulo='cerrarModalArticulo()'  @mostrarArticulos='mostrarArticulos()'></CrearArticulos>
    </v-dialog>
  </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState, mapActions} from 'vuex'
import CrearProveedores from '../components/CrearProveedores'
import CrearArticulos from '../components/CrearArticulos'
import 'sweetalert2/dist/sweetalert2.min.css';
import API from '@/api'
export default {
  name: 'SiFrontendCajaMenuda',
  components: {
    CrearProveedores,
    CrearArticulos
  },

  data() {
    return {
      formulario:1,
      botonRegistrar:null,
      dialogProveedor:false,
      dialogArticulo:false,
      titulo: -1,
      overlay:false,
      btnRegistrar:false,
      opacity:0,
      buscando: true,
      datos:true,
      mensaje: false,
      botones:null,
      progressBar:true,
      search:'',
      codProveedor:'',
      verifivarNota:false,
      verificarCaja:false,
      porcentajeITBMS:{},
      menuFechaNota: false,
      disabledFechaFactura:true,
      btnSiguiente:false,
      menuFechaFactura: false,
      localizaciones:{},
      loader:null,
      editedItem:{
        no_caja_menuda:'',
        no_nota:'',
        fecha_nota:null,
        no_factura:'',
        fecha_factura:null,
        fk_solicitado:'',
        solicitado_por:'',
        aprobado_por:'',
        fk_proveedor:'',
        observacion:'',
        usuario:'',
        articulosCompras:
        [
          {
            no_item: 1,
            fk_articulo:'',
            descripcion:'',
            refe_proveedor:'',
            cantidad_pedida:'',
            precio:'',
            sub_total:'',
            itbms:'',
            total:'',
            porcentaje:'',
            fk_localizacion:''
          }
        ]
      },
      despacho:[],
      departamentos:[],
      empleados:[],
      empleadosAprobado:[],
      codigoProveedor:[],
      rulesNotas: 
      [
        value => !!value || 'Campo obligatorio.',
        v => /^['A-Za-z']+[-]+['A-Za-z']+[-]+['A-Za-z']+[-]+[0-9]+[-]+[0-9]/.test(v) || 'El campo debe de tener letras, numeros y guión',
        value => (value && value.length == 20) || 'El campo debe de tener maximo 20 caracteres',
      ],

      rulesCajaMenuda: 
      [
        value => !!value || 'Campo obligatorio.',
        v => /^['A-Za-z']+[-]+['A-Za-z']+[-]+['A-Za-z']+[-]+[0-9]+[-]+[0-9]/.test(v) || 'El campo debe de tener letras, numeros y guión',
        value => (value && value.length == 20) || 'El campo debe de tener maximo 20 caracteres',
      ],

      numberRule: 
      [
          value => !!value || 'Campo obligatorio.',
          v => v > 0 || 'El valor debe ser mayor a cero'
      ],
      headers: 
      [
        {text: 'Código', align: 'start', sortable: false, value: 'codigo'},
        { text: 'Descripción', value: 'descripcion'},
        { text: 'Marca', value: 'marca',filterable:false},
        { text: 'Modelo', value: 'modelo',filterable:false},
        { text: 'Acción', value: 'actions', sortable: false},
      ],
      desserts:[],
      nowDate: new Date().toISOString().slice(0,10),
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
    tituloFormulario(){
      return this.titulo === -1 ? 'caja menuda' : ''
    },

    fecha_nota: {
      get() {
          return this.formatoFechaNota(this.editedItem.fecha_nota)
      },
      set() {
          this.editedItem.fecha_nota = null
      }
    },

    fecha_factura: {
      get() {
          return this.formatoFechaFactura(this.editedItem.fecha_factura)
      },
      set() {
          this.editedItem.fecha_factura = null
      }
    },

    cantArrayArticulo () {
      return this.editedItem.articulosCompras.length
    },

    subtotal: { 
      get() {

        let cant2 = this.editedItem.articulosCompras.length
        if (cant2){
          let subT = this.editedItem.articulosCompras.map(val => parseFloat(val.sub_total))
          let totalSub = subT.reduce((acc, act) =>  
            acc + act 
        )
          this.editedItem.sub_total = totalSub
            if (this.editedItem.sub_total > 0) {
          }
          return totalSub.toFixed(2);
        }
     
      },

      set() {
      
        this.editedItem.sub_total = null
      }
     
    },

    itbms: {
      get() {
        let cant = this.editedItem.articulosCompras.length
        if (cant > 0) {
          let tot = this.editedItem.articulosCompras.map(val => parseFloat(val.itbms))
          let total = tot.reduce((acc, act) => 
            acc + act
        ) 
          this.editedItem.itbms= total
          return total.toFixed(2);
        }
      },
      
      set() {
        
        this.editedItem.itbms = null
      }

    },

    total: { 
      get() {
      let cant3 = this.editedItem.articulosCompras.length
      if (cant3) {
        let Orden = this.editedItem.articulosCompras.map(val => parseFloat(val.total))
        let totalOrdenCompra = Orden.reduce((acc, act) =>
          acc + act
        )
          this.editedItem.total = totalOrdenCompra
          return totalOrdenCompra.toFixed(2);
      }
    
      },

      set() {
        this.editedItem.total = null
      }
    
    },
  },

  mounted() {
    this.informacion()
  },

  methods: {
    ...mapActions(['mostrarSolicitudPendientes']),
    informacion(){
      const codigo_despacho = localStorage.getItem('codigo_despacho')
      if (!codigo_despacho) {
        this.$router.push({path:'/'})
      }

      this.loginDatos.codigo_despacho = codigo_despacho
      this.mostrarPorcentajesActivos()
      this.mostrarDespacho()
      this.traerSessionDespacho()
      this.mostrarProveedor()
      this.mostrarArticulos()
      this.getNombreEmpleado()
      this.editedItem.articulosCompras = []
    },

    salir(){
      this.overlay = true
      setTimeout(()=>{
        this.overlay = false
        this.$router.push({path:'/inicio'})
      },3000)
    },

    mostrarPorcentajesActivos: function () { 
      API .get('itbms')
      .then(resp => {
        this.porcentajeITBMS = resp.data.data
        if (this.porcentajeITBMS === null) {
          this.mensaje = true
          this.overlay = true
          setTimeout(() => {
            this.overlay = false
            this.$router.push({path:'/inicio'});
          }, 
            3000
          )
        } else { 
          this.mensaje = false
        }
      })
      .catch(() => {

      })
      .finally(() => {
        this.buscando = false
      })
    
    },

    verificarNotaExiste:function(){
      if (this.editedItem.no_nota.toUpperCase().length === 20 ) {
        API
        .post('mostrar_no_notas', {
            nota:this.editedItem.no_nota.toUpperCase(),
            id_solicitud:this.editedItem.id_solicitud
        } )
        .then(res =>{
          let resp = res.data.data
          if (resp) {
            this.verifivarNota = true
            this.btnSiguiente = true
          } else {
            {
            this.verifivarNota = false
            this.btnSiguiente = false
          } 
          }
        })
      } else if (this.editedItem.no_nota.toUpperCase().length <=19) {
        this.verifivarNota = false
        this.btnSiguiente = false
      }
         
    },

    mostrarCajaMenuda:function(){
       if (this.editedItem.no_caja_menuda.toUpperCase().length === 20 ) {
        API
        .post('mostrar_no_caja_menuda', {
            no_caja_menuda:this.editedItem.no_caja_menuda.toUpperCase(),
            id_solicitud: parseInt(this.editedItem.id_solicitud)
        } )
        .then(res =>{
          let resp = res.data.data
          if (resp) {
            this.verificarCaja = true
            this.btnSiguiente = true
          } else {
            {
            this.verificarCaja = false
            this.btnSiguiente = false
          } 
          }
        })
      } else if (this.editedItem.no_caja_menuda.toUpperCase().length <=19) {
        this.verificarCaja = false
        this.btnSiguiente = false
      }
    },

    formatoFechaNota (fechNota) {
      if (!fechNota) return null
        const [year, month, day] = fechNota.split('-')
      return `${day}/${month}/${year}`
    },

    desabilitarFactura: function () { 
      this.disabledFechaFactura = false
    },


    formatoFechaFactura (fechFactura) {
      if (!fechFactura) return null
        const [year, month, day] = fechFactura.split('-')
      return `${day}/${month}/${year}`
    },

    async mostrarDespacho () { 
      const response = await API.get('despacho');
      this.despacho = response.data.data;
      return
    },

    async traerSessionDespacho () { 
      const response = await API.get('sessiones_de_despacho_interna')
      this.departamentos = response.data.data
      return
    },

    async getNombreEmpleado () { 
      const nombreEmpleados = localStorage.getItem('codigo_despacho',this.loginDatos.codigo_despacho);
      if (! this.loginDatos.codigo_despacho && ! nombreEmpleados) {
          return
      }
      this.loginDatos.codigo_despacho =   this.loginDatos.codigo_despacho || nombreEmpleados
      const response = await API.get('traerEmpleados/' + this.loginDatos.codigo_despacho)
      this.empleadosAprobado = response.data.data
    },

    async mostrarProveedor () { 
      const response = await API.get('mostrar_proveedores_activos')
      this.codigoProveedor = response.data.data
      return
    },

    getNombreProveedores () {
      if (this.editedItem.fk_proveedor !== null) {
        let objProveedor =  this.codigoProveedor.find(data => data.id_proveedor === this.editedItem.fk_proveedor)
        this.codProveedor = objProveedor.codigo_proveedor
      } else this.codProveedor = null

    },

    crearProveedor(){
      this.overlay = true
      setTimeout(() => {
        this.overlay = false
        this.dialogProveedor = true
      }, 
        3000
      )
    },

   async mostrarArticulos () { 
    this.datos = true
    const respuesta = await API.get('vistasArticulos')
    this.desserts = respuesta.data.data
    this.datos = false
    return
     
    },

    cerrarModalProveedor: function () {
      this.dialogProveedor = false
    
    },

    siguiente(){
      if (this.$refs.validarDatosGenerales.validate()) {
        this.formulario = 2
      }
    },

    elegirArticulo: function (item) {
      let {articulosCompras} = this.editedItem
      let cant = articulosCompras.filter(data=>data.fk_articulo === item.id_articulo)

      if (cant.length > 0) {
        Swal.fire({
          icon: 'info',
          title: 'Este codigo de artículo existe en la lista',
          showConfirmButton: false,
          timer: 1500
        })
      } else {
        this.editedItem.articulosCompras.push({
          no_item: this.cantArrayArticulo + 1,
          fk_articulo : item.id_articulo,
          codigo : item.codigo,
          descripcion: item.descripcion,
          marca: item.marca,
          modelo: item.modelo,
          unidad_medida: item.unidad_de_medida,
          fk_unidad_medida: item.fk_unidad_medida,
          refe_proveedor:'',
          cantidad_pedida: '',
          precio: item.ultimo_precio,
          sub_total: 0,
          itbms: 0,
          total: 0,
          porcentaje: this.porcentajeITBMS.porcentaje,
          fk_localizacion: this.localizaciones.id_localizacion
        })
      }
    },

    deleteFind: function(index) {
      this.editedItem.articulosCompras.splice(index, 1)
      this.updateItem()
    },

    updateItem () {
      this.editedItem.articulosCompras.forEach((data, i) => {
        data.no_item = i + 1
        
      })
    },

    verificarValidacionCantidad: function (index) { 
      var cantidad   = this.editedItem.articulosCompras[index].cantidad_pedida
      var precio     = this.editedItem.articulosCompras[index].precio
      var porcentaje = this.editedItem.articulosCompras[index].porcentaje
      var TotalSubtotal = (precio * cantidad)
      var totalItbms    = (TotalSubtotal) * (porcentaje)/100
      var TOTAL         = (TotalSubtotal + totalItbms)
      this.editedItem.articulosCompras[index].sub_total =  parseFloat(TotalSubtotal).toFixed(2); 
      this.editedItem.articulosCompras[index].itbms     =  parseFloat(totalItbms).toFixed(2); 
      this.editedItem.articulosCompras[index].total     =  parseFloat(TOTAL).toFixed(2); 
    },

    verificarFormatoPrecio: function (index) { 
      var valorB     = this.editedItem.articulosCompras[index].cantidad_pedida
      var valorC     = this.editedItem.articulosCompras[index].precio
      var porcentaje = this.editedItem.articulosCompras[index].porcentaje
      var subtotal   = (valorB * valorC)
      var totalItbms = (subtotal) * (porcentaje)/100
      var TOTAL      = (subtotal + totalItbms)
      this.editedItem.articulosCompras[index].sub_total =  parseFloat(subtotal).toFixed(2);
      this.editedItem.articulosCompras[index].itbms     =  parseFloat(totalItbms).toFixed(2); 
      this.editedItem.articulosCompras[index].total     =  parseFloat(TOTAL).toFixed(2); 

    },

   async traerLocalizaciones(){
     if (this.editedItem.fk_solicitado !== null) {
       const respuesta = await API.get('localizacion_prederteminada/' + this.editedItem.fk_solicitado)
       this.localizaciones = respuesta.data.data

      const response = await API.get('traerEmpleados/' + this.editedItem.fk_solicitado)
      this.empleados = response.data.data
       return
     }
    },

  abrirModalArticulo:function(){
    this.overlay = true
    setTimeout(() => {
      this.overlay = false
      this.dialogArticulo = true
    }, 
      3000
    )
  },

  cerrarModalArticulo: function () {
    this.dialogArticulo = false
  },

  registrar(){
    if (this.$refs.validarDatosGenerales.validate() && this.$refs.validarDetalleArticulo.validate()) {
      if (this.editedItem.articulosCompras.length == 0) {
        Swal.fire({
          icon: 'info',
          title: 'No hay ningún atrículo para procesar la orden de compra',
          showConfirmButton: false,
          timer: 1500
        })
      } else {
         this.loader = 'btnRegistrar'
         this.editedItem.usuario = this.loginDatos.fk_usuario
         const registrar = async()=>{
           try {
             const respuesta = await API.post('registrar_caja_menuda', this.editedItem)
             if (respuesta.data.ok == true) {
               const {id_solicitud} = respuesta.data.data
               localStorage.setItem('id_solicitud', id_solicitud);
              this.mostrarSolicitudPendientes()
              this.$router.push('/editar-caja-menuda')
              this.mensajeExistoso(respuesta.data.existoso)
             } else if (respuesta.data.ok == false) {
               this.mensajeError(respuesta.data.error)
             }
           } catch (error) {
             if (error) {
                Swal.fire( 
                  { 
                    icon:'error',
                    title:'Hubo un error en el registro, consulte con el administrador del sistema',
                    showConfirmButton: false,
                    timer: 1500
                  }
                )
             }
           }
         }

         return registrar();
      }
    } else {
      Swal.fire({
        icon: 'info',
        title: 'Faltan datos obligatorios por completar',
        showConfirmButton: false,
        timer: 1500
      })
    }
  },

  mensajeExistoso:function(existoso){
    Swal.fire({
        icon: 'success',
        title: 'Genial!',
        text: existoso,
        showConfirmButton: false,
        timer: 1500
    })
  },

  mensajeError:function(error) {
    Swal.fire( 
        { 
        icon:'error',
        title:error,
        showConfirmButton: false,
        timer: 1500
        }
    )

  },


  },
};
</script>

<style>
#datosFormulario{
  color: #1A5276;
  font-family: "Trebuchet MS", Helvetica, sans-serif;  
  font-size:15px;
}

#campoObligario{
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size: 15px;
    color: black; 
}

#cabecera{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

#titulo{
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  color: #1A5276;
  font-size: 15px;
}

.my-input input{
  text-transform: uppercase;
}

</style>