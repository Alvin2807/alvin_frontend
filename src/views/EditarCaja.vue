<template>
  <v-app>
    <v-container>
      <v-stepper
        v-model="formulario"
        vertical
        class="elevation-0"
        v-if="!buscando && !mensaje"
      >
      <v-toolbar class="elevation-0"  id="cabecera" flat>
        <div class="text-center">
          <h3 id="titulo">{{tituloFormulario.toUpperCase()}}
              <span>{{editedItem.no_caja_menuda}}</span>
          </h3>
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
      <v-toolbar flat>
        <v-spacer></v-spacer>
        <v-btn-toggle v-model="botonesAcciones">
          <v-row>
            <v-btn
              sm
              text
              outlined
              color="#1A5276"
              v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
              :loading="btnCancelar"
              :disabled="disabledCancelar"
              @click="cancelar()"
            ><v-icon class="red--text">close</v-icon>
              cancelar
            </v-btn>
            <v-btn
              sm
              text
              outlined
              color="#1A5276"
              :loading="btnConfirmar"
              :disabled="disabledConfirmar"
                v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
              @click="confirmar()"
            ><v-icon class="teal--text">done</v-icon>
              confirmar
            </v-btn>
            <v-btn
              sm
              text
              outlined
              color="#1A5276"
              :loading="btnGuardar"
              v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
              @click="guardar()"
            ><v-icon class="primary--text">save</v-icon>
              guardar
            </v-btn>
            <v-btn 
                color="#1A5276"
                text
                outlined
                class="pa-5"
                :loading="btnPDF"
                @click="imprimir()"
            ><v-icon  color="#1A5276">print</v-icon>
                imprmir
            </v-btn>
          </v-row>
          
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
                    <v-text-field
                      v-model="editedItem.solicitado_por"
                      type="text"
                      color="#1A5276"
                      maxlength="100"
                      label="Despacho"
                      class="caption my-input"
                      dense
                      readonly
                      autocomplete="off"
                      :rules="$rules.required"
                      @change="mostrarLocalizacionesCajaMenuda()"
                    >
                    </v-text-field>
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
                  v-model="editedItem.nombre_solicitante"
                  :items="empleados"
                  item-text="nombre_empleado"
                  item-value="nombre_empleado"
                  dense
                  label="Solicitado por*"
                  class="caption my-input"
                  color="#1A5276"
                  no-data-text="No hay datos disponibles"
                  autocomplete="off"
                  :rules="$rules.required"
                >
                </v-autocomplete>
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
                      v-model="editedItem.codigo_proveedor"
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
         <h3 id="datosFormulario">Detalles de Artículos</h3>
      </v-stepper-step>
      <v-stepper-content step="2">
        <v-card class="elevation-0">
          <v-form ref="validarDetalleArticulo">
            <div
              v-for="(articulo, index) in editedItem.articulosCompras" v-bind:key="index + articulo"
            >
              <v-toolbar class="mt-2 elevation-0" style="border-bottom:1px solid black">
                <h3 class="mt-3 red--black">N° item: {{articulo.item}}</h3>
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
                    <p>{{articulo.unidad_de_medida}}</p>
                </span>
                <v-col 
                    cols="12"
                    sm="2"
                  >
                    <v-autocomplete
                      v-model="articulo.fk_localizacion"
                      :items="localizaciones"
                      item-text="localizacion"
                      item-value="id_localizacion"
                      dense
                      label="Localización*"
                      class="caption my-input"
                      color="#1A5276"
                      no-data-text="No hay datos disponibles"
                      autocomplete="off"
                      :rules="$rules.required"
                    >
                    </v-autocomplete>
                </v-col>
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
                <div v-if="cantidadArticulosCompras">
                  <v-tooltip top>
                    <template v-slot:activator="{on, attrs}">
                        <v-btn 
                          color="#1A5276"
                          text
                          small
                          v-on="on"
                          v-bind="attrs"
                          class="mt-5"
                          @click="cancelarArticulo(index,articulo)"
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
                  <p>$ {{editedItem.sub_total}}</p>
                </span>
                <span class="font-weight-bold mx-3">ITBMS
                  <p>$ {{editedItem.itbms}}</p>
                </span>
                <span class="font-weight-bold mx-3">Total
                  <p>$ {{editedItem.total}}</p>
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
            :loading="datosInfo"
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
    <CrearArticulos :ordenArticulo="2" @cerrarModalArticulo='cerrarModalArticulo()' @mostrarArticulos='mostrarArticulos()'></CrearArticulos>
    </v-dialog>
  
  </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState, mapActions} from 'vuex'
import CrearProveedores from '../components/CrearProveedores'
import CrearArticulos from '../components/CrearArticulos'
import autoTable from 'jspdf-autotable'
import { jsPDF } from "jspdf";
import mpImg from '@/assets/logoMP.js';
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';

export default {
  name: 'SiFrontendEditarCaja',
  components: {
    CrearProveedores,
    CrearArticulos
  },
  

  data() {
    return {
      formulario: 1,
      titulo: -1,
      overlay:false,
      progressBar:true,
      btnGuardar:false,
      botonesAcciones:null,
      dialogArticulo:false,
      btnPDF:false,
      btnCancelar:false,
      disabledConfirmar:false,
      disabledCancelar:false,
      btnConfirmar:false,
      datosInfo:true,
      verifivarNota:false,
      botones:null,
      search:'',
      opacity:0,
      loader:null,
      btnSiguiente:false,
      menuFechaNota: false,
      menuFechaFactura: false,
      disabledFechaFactura:true,
      buscando: true,
      dialogProveedor:false,
      porcentajeITBMS:{},
      mensaje: false,
      verificarCaja:false,
      editedItem:{
        no_caja_menuda:'',
        no_nota:'',
        fecha_factura:null,
        fecha_nota:null,
        no_factura:'',
        fk_solicitado:'',
        nombre_solicitante:'',
        fk_seccion:'',
        solicitado_por:'',
        aprobado_por:'',
        fk_proveedor:'',
        codigo_proveedor:'',
        observacion:'',
        usuario:'',
        articulosCompras:
        [
          {
            item: 1,
            refe_proveedor:'',
            fk_articulo:'',
            precio:'',
            sub_total:'',
            itbms:'',
            total:'',
            porcentaje:'',
            fk_localizacion:''
          }
        ]
      },
      rulesCajaMenuda: 
      [
        value => !!value || 'Campo obligatorio.',
        v => /^['A-Za-z']+[-]+['A-Za-z']+[-]+['A-Za-z']+[-]+[0-9]+[-]+[0-9]/.test(v) || 'El campo debe de tener letras, numeros y guión',
        value => (value && value.length == 20) || 'El campo debe de tener maximo 20 caracteres',
      ],
      rulesNotas: 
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
      nowDate: new Date().toISOString().slice(0,10),
      despacho:[],
      departamentos:[],
      empleados:[],
      empleadosAprobado:[],
      codigoProveedor:[],
      localizaciones:[],
      headers: 
      [
        {text: 'Código', align: 'start', sortable: false, value: 'codigo'},
        { text: 'Descripción', value: 'descripcion'},
        { text: 'Marca', value: 'marca',filterable:false},
        { text: 'Modelo', value: 'modelo',filterable:false},
        { text: 'Acción', value: 'actions', sortable: false},
      ],
      desserts:[],
      datosPDF:{
        articulosComprasPDF:
        [
            {
                
            }
        ]
      },
      datosTitulos: 
        {
          cantidad_almacen:'',
          info:'SEDE PROCURADURÍA GENERAL DE LA NACIÓN',
          sede:'PROCURADURÍA GENERAL DE LA NACIÓN',
          pais:'Panamá, República de Panamá',
          tituloCompra:'DATOS DE CAJA MENUDA',
          tituloDatosProveedor:'DATOS DE PROVEEDOR',
          tituloDatosEntrega:'DATOS DE ENTREGA',
          no_factura:'No. de factura',
          no_caja_menuda:'No. de caja menuda:',
          no_nota: 'No. de nota:',
          fecha_nota:'Fecha de nota:',
          fecha_factura:'Fecha de factura:',
          codigo_proveedor:'Código:',
          proveedor:'Nombre:',
          direccion:'Dirección:',
          contacto:'Representante:',
          dv:'DV:',
          ruc:'RUC/Céd:',
          telefono1:'Teléfono:',
          email:'Correo:',
          unidad_solicitante:'Unidad Solicitante:',
          plazo_entrega:'Plazo de Entrega:',
          fecha_aprox_entrega:'Fecha Aprox. de Entrega:',
          sub_total_caja:'Subtotal de caja',
          total_itbms:'Total de ITBMS',
          total:'Total de caja',
          observacion:'Observacion:',
               
      },
    };
  },

  computed: {
    ...mapState(['loginDatos', 'rolesUsuarios', 'datos']),
    tituloFormulario(){
      return this.titulo === -1 ? 'editar caja menuda ' : ''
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

    cantidadArticulosCompras(){
      return this.editedItem.articulosCompras.length > 1
    },

    permisoDesactivar () { 
      return this.loginDatos
          
    },

  },

  mounted() {
    this.informacion()
  },

  watch: {
    loader(){
        const l = this.loader
        this[l] = !this[l]
        setTimeout(() =>(this[l] = false), 1000)
        this.loader = null
    }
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
      this.mostrarData()
      this.mostrarDespacho()
      this.traerSessionDespacho()
      this.mostrarProveedor()
      this.getNombreEmpleado()
      this.mostrarArticulos()
    },

    async mostrarData(){
      const solicitudes = localStorage.getItem('id_solicitud')
      if (!solicitudes) {
        this.$router.push({path:'/solicitudes'})
      }

      this.datos.id_solicitud = solicitudes
      const respuesta = await API.get('detalle_de_caja_menuda_pendiente/' + this.datos.id_solicitud)
      console.log(this.editedItem = respuesta.data.data);
      if (this.editedItem.fk_solicitado !== null) {
         const respuesta1 = await API.get('mostrar_localizaciones_deposito_tipo_inventario/' + this.editedItem.fk_solicitado)
        this.localizaciones = respuesta1.data.data

        const response = await API.get('traerEmpleados/' + this.editedItem.fk_solicitado)
        this.empleados = response.data.data
      }
      
      
    },

    async mostrarDespacho () { 
      const response = await API.get('despacho');
      this.despacho = response.data.data;
      return
    },


    salir(){
      this.overlay = true
      setTimeout(()=>{
        this.overlay = false
        this.$router.push({path:'/inicio'})
      }, 3000)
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
        this.editedItem.codigo_proveedor = objProveedor.codigo_proveedor
      } else this.editedItem.codigo_proveedor = null

    },

    
    siguiente(){
      if (this.$refs.validarDatosGenerales.validate()) {
        this.formulario = 2
      }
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

    cerrarModalProveedor: function () {
      this.dialogProveedor = false
    },

    async mostrarLocalizacionesCajaMenuda(){
      if (this.editedItem.fk_solicitado !== null) {
        const respuesta = await API.get('mostrar_localizaciones_deposito_tipo_inventario/' + this.editedItem.fk_solicitado)
        this.localizaciones = respuesta.data.data

        const response = await API.get('traerEmpleados/' + this.editedItem.fk_solicitado)
        this.empleados = response.data.data
        return
      }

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
      this.subTotalCompra()
      this.itbmsCompra()
      this.totalCompra()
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
      this.subTotalCompra()
      this.itbmsCompra()
      this.totalCompra()
    },

    subTotalCompra(){
        let cant2 = this.editedItem.articulosCompras.length
        if (cant2){
            let subT = this.editedItem.articulosCompras.map(val => parseFloat(val.sub_total))
            let totalSub = subT.reduce((acc, act) =>  
            acc + act 
        )   
            this.editedItem.sub_total = parseFloat(totalSub).toFixed(2);
            return 
        }
    },

    itbmsCompra(){
      let itbms = this.editedItem.articulosCompras.length
      if (itbms){
          let itbms = this.editedItem.articulosCompras.map(val => parseFloat(val.itbms))
          let totalItbms = itbms.reduce((acc, act) =>  
          acc + act 
      )
          this.editedItem.itbms =  parseFloat(totalItbms).toFixed(2);
          return
      }
    },

    totalCompra(){
      let total = this.editedItem.articulosCompras.length
      if (total){
          let tot = this.editedItem.articulosCompras.map(val => parseFloat(val.total))
          let total= tot.reduce((acc, act) =>  
          acc + act 
      )
          this.editedItem.total = parseFloat(total).toFixed(2);
          return 
      }
    },

    async mostrarArticulos () { 
      this.datosInfo = true
      const respuesta = await API.get('vistasArticulos')
      this.desserts = respuesta.data.data
      this.datosInfo = false
      return
     
    },

    elegirArticulo(item){
      let {articulosCompras} = this.editedItem
      let cant = articulosCompras.filter(data => data.fk_articulo === item.id_articulo)
      if (cant.length > 0) {
          Swal.fire
          ({
              icon: 'info',
              title: 'Este codigo de artículo existe en la lista',
              showConfirmButton: false,
              timer: 1500
          })
      } else {
      if (this.editedItem.fk_solicitado !== null) {
        API.get('localizacion_prederteminada/' + this.editedItem.fk_solicitado)
        .then(respuesta=>{
          this.editedItem.articulosCompras.push({
              item: this.cantArrayArticulo + 1,
              fk_articulo: item.id_articulo,
              codigo: item.codigo,
              descripcion: item.descripcion,
              marca: item.marca,
              modelo: item.modelo,
              unidad_de_medida: item.unidad_de_medida,
              refe_proveedor:'',
              cantidad_pedida:'',
              precio: item.ultimo_precio,
              sub_total: 0,
              itbms:0,
              total:0,
              porcentaje: this.porcentajeITBMS.porcentaje,
              fk_localizacion: respuesta.data.data.id_localizacion
          })
            this.disabledConfirmar = true
            this.disabledCancelar  = true

        })
      }
            
      }
    },

    cancelarArticulo(index,articulo){
      if (articulo.id_detalle) {
        Swal.fire({
          title: '¿Estas seguro de cancelar este artículo?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Sí',
          cancelButtonText:'No'
      }).then((result) => {
        if (result.isConfirmed) {
          const cancelarArticulo = async() => {
            try {
              const respuesta =  await API.put('cancelar_articulo_compra', {
                    id_detalle: articulo.id_detalle,
                    fk_articulo: articulo.fk_articulo,
                    cantidad_pedida_articulos: articulo.cantidad_pedida_articulos,
                    cantidad_pedida: articulo.cantidad_pedida,
                    usuario: this.loginDatos.fk_usuario
                })
                if (respuesta.data.ok == true) {
                    if (respuesta.data.mensajeNoCancelado) {
                    this.mensajeCancelarExisteCantidadRecibida(respuesta.data.mensajeNoCancelado)
                    } else {
                    this.informacion()
                    this.mensajeCancelarArticuloExistoso(respuesta.data.cancelarArticulo)
                    this.disabledCancelar = false
                    this.disabledConfirmar = false
                    }
                  
                } else if (respuesta.data.ok == false) {
                    this.mensajeErrorCancelarArticulo(respuesta.data.errorCancelarArticulo)
                }
            } catch (error) {
                if (error) {
                Swal.fire({
                    icon:'error',
                    title:'Hubo un error, consulte con el administrador del sistema',
                    showConfirmButton:false,
                    timer:2000
                })
                }
            }
          }

          return cancelarArticulo()
          
        }
      })
      } else {
        if (this.editedItem.articulosCompras.length > 1) {
          this.editedItem.articulosCompras.splice(index, 1)
          this.updateItem()
          this.subTotalCompra()
          this.itbmsCompra()
          this.totalCompra()
          this.disabledConfirmar = false
          this.disabledCancelar  = false
        }
      }
    },

    mensajeCancelarExisteCantidadRecibida:function(mensajeNoCancelado){
      Swal.fire({
          icon:'warning',
          title:mensajeNoCancelado,
          showConfirmButton:false,
          timer:2000
      })
    },

    mensajeCancelarArticuloExistoso:function(cancelarArticulo){
      Swal.fire({
          icon:'success',
          title:'!Genial',
          text:cancelarArticulo,
          showConfirmButton:false,
          timer:2000
      })
    },

    mensajeErrorCancelarArticulo:function(errorCancelarArticulo){
      Swal.fire({
          icon:'error',
          title:errorCancelarArticulo,
          showConfirmButton:false,
          timer:2000
      })
    },

    updateItem () {
      this.editedItem.articulosCompras.forEach((data, i) => {
          data.item = i + 1
          
      })
    },

    guardar(){
      if (this.$refs.validarDatosGenerales.validate() && this.$refs.validarDetalleArticulo.validate()) {
        this.loader = 'btnGuardar'
        this.editedItem.usuario = this.loginDatos.fk_usuario
        const guardar = async() =>{
          try {
            const respuesta = await API.put('editar_caja_menuda', this.editedItem)
            if (respuesta.data.ok == true) {
              this.informacion()
              this.mensajeGuardarExistoso(respuesta.data.mensaje)
              this.disabledConfirmar = false
              this.disabledCancelar = false
            } else if (respuesta.data.ok == false) {
              this.mensajeErrorExistoso(respuesta.data.errorEdicion)
            }
          } catch (error) {
            if (error) {
              Swal.fire
              ( 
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

        return guardar()
      } else {
        Swal.fire
        ({
          icon: 'info',
          title: 'Faltan datos obligatorios por completar',
          showConfirmButton: false,
          timer: 1500
        })
      }
    },

    mensajeGuardarExistoso:function(mensaje){
      Swal.fire({
          icon:'success',
          title:'!Genial',
          text:mensaje,
          showConfirmButton:false,
          timer:2000
      })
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

    mensajeErrorExistoso:function(errorEdicion){
      Swal.fire({
          icon:'error',
          title:errorEdicion,
          showConfirmButton:false,
          timer:2000
      })
    },

    imprimir(){
      this.loader = 'btnPDF'
      API
      .post('pdf_solicitud_compra/' + this.datos.id_solicitud)
      .then(respuesta=>{
        this.datosPDF =  respuesta.data.data;
        const doc = new jsPDF("a4");
        const addFooters = doc => {
          if (this.datosPDF.telefono1 === null) {
            this.datosPDF.telefono1 = ''
          }

          if (this.datosPDF.direccion === null) {
            this.datosPDF.direccion = ''
          }

          if (this.datosPDF.contacto === null) {
              this.datosPDF.contacto = ''
          }

          if (this.datosPDF.dv === null) {
              this.datosPDF.dv = ''
          }

          if (this.datosPDF.ruc === null) {
              this.datosPDF.ruc = ''
          }

          if (this.datosPDF.email === null) {
              this.datosPDF.email = ''
          }

          const pageCount = doc.internal.getNumberOfPages()
          doc.setFont('helvetica', 'italic')
          doc.setFontSize(10)
          for (var i = 1; i <= pageCount; i++) {
              doc.setPage(i)
              doc.text('Página ' + String(i) + ' de ' + String(pageCount), doc.internal.pageSize.width / 2, 287, {
                  align: 'center'
              })
          }

          //Sede procuraduria
          var x = 100; var y =30;
          doc.setFontSize(9);
          doc.text( x , y, this.datosTitulos.info, 'center').setFont(undefined, 'bold');

          //Procuraduria general de la nación
          doc.setFontSize(12);
          var a = 100; // Lado x
          var b = 25; // lado y
          doc.text(a, b, this.datosTitulos.sede ,'center').setFont(undefined, 'normal');

          //Republica de panamá
          doc.setFontSize(10);
          var c = 100; // lado x
          var d = 35; // lado y
          doc.text(c, d, this.datosTitulos.pais ,'center').setFont(undefined, 'normal');
                
          // Logo del MP
          doc.addImage(mpImg, "PNG", 15, 20, 25, 25);

          //Linea de datos de caja menuda
          var lx = 10; // largo x
          var lyiz = 45; // largo y izquierdo
          var lydr = 45; // largo y derecho
          var ancho = 200;
          doc.line(lx, lyiz, ancho, lydr).setFont(undefined, 'bold');
          doc.setLineWidth(0.1);

          //Titulo de caja menuda
          doc.setFontSize(10);
          var ax = 100; // lado x
          var by = 50; // lado y
          doc.text(ax, by, this.datosTitulos.tituloCompra ,'center').setFont(undefined, 'bold');

          //No de nota
          doc.setFontSize(8);
          var tix = 11; // titulo lado x
          var tiy = 60; // titulo lado y
          var campx = 35; // campo lado x
          var campy = 60; // campo lado y
          var lsx = 35; // lado x 
          var lsy = 61; // lado y izquierdo
          var lyb = 61; //lado y derecho
          var anchoa = 80; // ancho
          doc.text(tix, tiy, this.datosTitulos.no_nota).setFont(undefined, 'normal');
          doc.text(campx, campy, this.editedItem.no_nota).setFont(undefined, 'normal');
          doc.line(lsx, lsy, anchoa, lyb).setFont(undefined, 'bold');
          doc.setLineWidth(0.1);


        //fecha de nota
            doc.setFontSize(8);
            var sx = 11; // lado x
            var sy = 66; // lado y
            var dx = 35;
            var dy = 66;
            var lnxa = 35; //linea x 
            var lnyb = 67; // linea y izquierda
            var lnyy = 67; // linea y derecha
            var anchoS = 80; //ancho
            doc.text(sx, sy, this.datosTitulos.fecha_nota).setFont(undefined, 'normal');
            doc.text(dx, dy, this.fecha_nota).setFont(undefined, 'normal');
            doc.line(lnxa , lnyb, anchoS, lnyy).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Fecha de factura
            doc.setFontSize(8);
            doc.text(x = 140, y = 60, this.datosTitulos.fecha_factura).setFont(undefined, 'normal');
            doc.text(x = 170, y = 60, this.fecha_factura).setFont(undefined, 'normal');
            doc.line(x =170,  y = 61,  a = 198, y = 61).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //no de factura
            doc.setFontSize(8);
            doc.text(x = 140, y = 66, this.datosTitulos.no_factura).setFont(undefined, 'normal');
            doc.text(x = 170, y = 66, this.datosPDF.no_factura).setFont(undefined, 'normal');
            doc.line(x = 170, y = 67, a = 198, y = 67).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //No de caja menuda
            doc.setFontSize(8);
            doc.text(x = 11, y = 72, this.datosTitulos.no_caja_menuda).setFont(undefined, 'normal');
            doc.text(x = 40, y = 72, this.datosPDF.no_caja_menuda).setFont(undefined, 'normal');
            doc.line(x = 40, y = 73, a = 80, y = 73).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Linea de datos de proveedor
            doc.line( x = 10, y = 75, a = 200, y = 75).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Datos del proveedor
            doc.setFontSize(10);
            doc.text( x = 100, y = 79, this.datosTitulos.tituloDatosProveedor,'center').setFont(undefined, 'normal');
            doc.line( x = 10,  y = 80, a = 200, y = 80).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 11, y = 86, this.datosTitulos.codigo_proveedor).setFont(undefined, 'normal');
            doc.text( x = 38, y = 86, this.datosPDF.codigo_proveedor).setFont(undefined, 'normal');
            doc.line( x = 38, y = 87, a = 75, y = 87).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 11,  y = 92, this.datosTitulos.proveedor).setFont(undefined, 'normal');
            doc.text( x = 38,  y = 92, this.datosPDF.proveedor).setFont(undefined, 'normal');
            doc.line( x = 38,  y = 93,  a = 125, y = 93).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 11, y = 98, this.datosTitulos.direccion).setFont(undefined, 'normal');
            doc.text( x = 38, y = 98, this.datosPDF.direccion).setFont(undefined, 'normal');
            doc.line( x = 38, y = 99,  a = 125, y = 99).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 11, y = 104, this.datosTitulos.contacto).setFont(undefined, 'normal');
            doc.text( x = 38, y = 104, this.datosPDF.contacto).setFont(undefined, 'normal');
            doc.line( x = 38, y = 105,  a = 125, y = 105).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.line( x = 10, y = 107, a =200, y = 107).setFont(undefined, 'bold'); //Linea horizontal de datos de entrega-arriba
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 130, y = 86, this.datosTitulos.dv).setFont(undefined, 'normal');
            doc.text( x = 150, y = 86, this.datosPDF.dv).setFont(undefined, 'normal');
            doc.line( x = 150, y = 87,  a = 200, y = 87).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 130, y = 92, this.datosTitulos.ruc).setFont(undefined, 'normal');
            doc.text( x = 150, y = 92, this.datosPDF.ruc).setFont(undefined, 'normal');
            doc.line( x = 150, y = 93, a = 200, y = 93).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 130,  y = 98, this.datosTitulos.telefono1).setFont(undefined, 'normal');
            doc.text( x = 150,  y = 98, this.datosPDF.telefono1).setFont(undefined, 'normal');
            doc.line( x = 150,  y = 99,  a = 200,  y = 99).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.setFontSize(8);
            doc.text( x = 130, y = 104, this.datosTitulos.email).setFont(undefined, 'normal');
            doc.text( x = 150, y = 104, this.datosPDF.email).setFont(undefined, 'normal');
            doc.line( x = 150, y = 105, a = 200, y = 105).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Datos de entrega
            doc.setFontSize(10);
            doc.text( x = 100, y = 111, this.datosTitulos.tituloDatosEntrega ,'center').setFont(undefined, 'bold');
            doc.line( x = 10,  y = 112,  a = 200,  y = 112).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Unidad solicitante
            var lMargin  = 45; // Margin inzquierdo
            var rMargin  = 45; //Margin dereho
            var pdMargin = 230; // Ancho oj A4
            var solicitadoPor = this.datosPDF.solicitado_por
            doc.setFontSize(8);
            doc.text( x = 11,  y = 118, this.datosTitulos.unidad_solicitante).setFont(undefined, 'normal');
            var lines = doc.splitTextToSize(solicitadoPor, (pdMargin-lMargin-rMargin));
            doc.text(lMargin,  y = 118, lines).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            doc.line( x = 10,  y = 133, a = 200,  y = 133).setFont(undefined, 'normal'); //Linea horizontal de arriba-encabezado
            doc.setLineWidth(0.1);

            doc.setLineWidth(0.1);
            doc.line(200, 133, 200, 45); // Linea vertical-segunda

            doc.setLineWidth(0.1).setFont(undefined, 'bold');
            doc.line(10, 133, 10, 45); // Linea vertical-primera

            let datosPDF   = []
            let arrayDatos = []

            for ( let i = 0; i < this.datosPDF.articulosComprasPDF.length; i++) {
                arrayDatos[0] = this.datosPDF.articulosComprasPDF[i].item 
                arrayDatos[1] = this.datosPDF.articulosComprasPDF[i].codigo
                arrayDatos[2] = this.datosPDF.articulosComprasPDF[i].descripcion
                arrayDatos[3] = this.datosPDF.articulosComprasPDF[i].cantidad_pedida
                arrayDatos[4] = this.datosPDF.articulosComprasPDF[i].unidad_de_medida
                arrayDatos[5] = this.datosPDF.articulosComprasPDF[i].precio
                arrayDatos[6] = this.datosPDF.articulosComprasPDF[i].itbms
                arrayDatos[7] = this.datosPDF.articulosComprasPDF[i].sub_total
                arrayDatos[8] = this.datosPDF.articulosComprasPDF[i].total
                datosPDF.push(arrayDatos)
                arrayDatos = []
            }

            // Tabla del detalle de la orden:

            var ladoy = 132 +1
            autoTable(doc,{
                styles: {overflow: 'linebreak', fontSize: 7},
                startY: ladoy,
                theme: 'plain',
                tableWidth: 'auto',
                head: [['Item', 'Cod.', 'Descripción', 'Cant.', 'UM', 'P/U', 'ITBMS', 'Subtotal', 'Total']],
                body: datosPDF
            })

            //Subtotal de Orden
            doc.setFontSize(10);
            y = doc.lastAutoTable.finalY + 10
            doc.text( x = 140, y , this.datosTitulos.sub_total_caja).setFont(undefined, 'normal');
            doc.text( x = 180, y ,  String(this.editedItem.sub_total)).setFont(undefined, 'bold');

            doc.setFontSize(10);
            y = doc.lastAutoTable.finalY + 15
            doc.text( x = 143, y, this.datosTitulos.total_itbms).setFont(undefined, 'normal');
            doc.text( x = 180, y, String(this.editedItem.itbms)).setFont(undefined, 'bold');

            doc.setFontSize(10);
            y = doc.lastAutoTable.finalY + 20
            doc.text( x = 145, y , this.datosTitulos.total).setFont(undefined, 'normal');
            doc.text( x = 180, y , String(this.editedItem.total)).setFont(undefined, 'bold');
                




        }

        addFooters(doc)
        doc.save("Caja menuda No_" + this.datosPDF.no_caja_menuda);
      })
    },

    confirmar(){
      if (this.$refs.validarDatosGenerales.validate() && this.$refs.validarDetalleArticulo.validate()) {
        this.loader = 'btnConfirmar'
        Swal.fire({
          title: '¿Estas seguro de confirmar?',
          text: "Se confirmará en las siguientes localizaciones",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Sí',
          cancelButtonText:'No'
      }).then((result) => {
        if (result.isConfirmed) {
          const confirmar = async() => {
            try {
              this.editedItem.usuario = this.loginDatos.fk_usuario
              const respuesta = await API.put('confirmar_caja_menuda', this.editedItem)
              if (respuesta.data.ok == true) {
                this.mostrarSolicitudPendientes()
                this.mensajeConfirmarExistoso(respuesta.data.confirmado)
                this.$router.push({path:'/inicio'})
              } else if (respuesta.data.ok == false) {
                this.mensajeErrorConfirmacion(respuesta.data.errorConfirmar)
              }
            } catch (error) {
              if (error) {
                Swal.fire
                  ( 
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
          return confirmar();
        }
      })
      }
    },

    mensajeConfirmarExistoso:function(confirmado){
      Swal.fire({
          icon:'success',
          title:'!Genial',
          text:confirmado,
          showConfirmButton:false,
          timer:2000
      })
    },

    mensajeErrorConfirmacion:function(errorConfirmar){
      Swal.fire({
          icon:'error',
          title:errorConfirmar,
          showConfirmButton:false,
          timer:2000
      })
    },

    cancelar(){
      this.overlay = true
      setTimeout(()=>{
          this.overlay = false
          const consultar = async() =>{
              const respuesta = await API.post('verificar_existe_cantidad_recibida_orden_compra/' + this.editedItem.id_solicitud)
              if (respuesta.data.ok == true) {
                  this.mensajeExisteCantidadArticulo(respuesta.data.mensajeExisteCantidad) 
              } else {
                  Swal.fire({
                      title: '¿Estas seguro de cancelar esta solicitud de caja menuda?',
                      icon: 'warning',
                      showCancelButton: true,
                      confirmButtonColor: '#3085d6',
                      cancelButtonColor: '#d33',
                      confirmButtonText: 'Sí',
                      cancelButtonText:'No'
                  }).then((result) => {
                  if (result.isConfirmed) {
                      try {
                          this.editedItem.usuario = this.loginDatos.fk_usuario
                          API.put('cancelar_orden_de_compra', this.editedItem)
                          .then(respuesta1=> {
                              if (respuesta1.data.ok == true) {
                                  this.mostrarSolicitudPendientes()
                                  this.mensajeCancelarOrdenExistoso(respuesta.data.mensaje)
                                  this.$router.push({path:'/inicio'})
                              } else if (respuesta1.data.ok == false) {
                                  this.mensajeErrorCancelarOrden(respuesta.data.errorCancelarOrden) 
                              }

                          })
                          
                      } catch (error) {
                          if (error) {
                              Swal.fire({
                                  icon:'error',
                                  title:'Hubo un error, consulte con el administrador del sistema',
                                  showConfirmButton:false,
                                  timer:2000
                              }) 
                          }
                      }
                  }
                  })
              }
          }
          return consultar()
      },3000)
    },

    mensajeExisteCantidadArticulo:function(mensajeExisteCantidad){
      Swal.fire({
          icon:'error',
          title:mensajeExisteCantidad,
          showConfirmButton:false,
          timer:2000
      })
    },

    mensajeCancelarOrdenExistoso:function(mensaje){
      Swal.fire({
          icon:'success',
          title:'!Genial',
          text:mensaje,
          showConfirmButton:false,
          timer:2000
      })
    },

    mensajeErrorCancelarOrden:function(errorCancelarOrden){
      Swal.fire({
          icon:'error',
          title:errorCancelarOrden,
          showConfirmButton:false,
          timer:2000
      })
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
  },
};
</script>

<style>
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

.my-input input{
  text-transform: uppercase;
}

</style>