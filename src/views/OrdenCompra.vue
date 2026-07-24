<template>
  <v-app>
    <v-container>
      <v-stepper
        v-model="formulario"
        vertical
        v-if="!buscando && !mensaje"
        class="elevation-0"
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
          
        </v-toolbar>
        <v-stepper-step
          :complete="formulario > 1"
          step="1"
          color="#1A5276"
        >
          <h3 id="datosFormulario">Datos Generales</h3>
        </v-stepper-step>

        <v-stepper-content step="1">
          <span id="campoObligarorioOrden">Campos requeridos*</span>
          <v-card class="elevation-0">
              <v-alert
                  dense
                  type="error"
                  v-if="verifiOrden"
                >
                  El número de orden de compra <strong>{{editedItem.orden_compra.toUpperCase()}}</strong> existe.
              </v-alert>
              <v-alert
                dense
                type="error"
                v-if="verifivarNota"
              >
                El número de nota <strong>{{editedItem.no_nota.toUpperCase()}}</strong> existe.
              </v-alert>
              <v-form ref="validarDatosGenerales">
                <v-row class="mt-3">
                  <v-col
                      cols="12"
                      sm="6"
                      md="3"
                    >
                      <v-text-field
                        v-model="editedItem.orden_compra"
                        type="text"
                        color="#1A5276"
                        label=" N° de orden de compra*"
                        class="caption my-input"
                        maxlength="10"
                        dense
                        autocomplete="off"
                        :counter="10"
                        :rules="rulesOrden"
                        @input="verificarOrdenCompraExiste(editedItem.orden_compra)"
                      >
                      </v-text-field>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="6"
                    md="2"
                  >
                    <v-menu
                      v-model="menuForden"
                      :close-on-content-click="false"
                      :nudge-left="80"
                      transition="fab-transition"
                      offset-y
                      min-width="auto"
                    >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field
                          v-model="fecha_orden"
                          label="Fecha de orden*"
                          prepend-inner-icon="mdi-calendar"
                          readonly
                          v-bind="attrs"
                          v-on="on"
                          dense
                          color="#1A5276"
                          class="caption my-input"
                          :rules="$rules.required"
                        ></v-text-field>
                      </template>
                      <v-date-picker
                        v-model="editedItem.fecha_orden"
                        @input="menuForden = false +  desabilitar()"
                        color="#1A5276"
                        locale="es"
                        class="caption"  
                        :min="editedItem.fecha_nota"
                        :max="nowDate"

                      ></v-date-picker>
                    </v-menu>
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
                    ></v-text-field>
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
                          :disabled="desabilitarFecha"
                        >
                        </v-text-field>
                      </template>
                      <v-date-picker
                        v-model="editedItem.fecha_nota"
                        @input="menuFechaNota = false + desabilitarFactura()"
                        color="#1A5276"
                        locale="es"
                        class="caption"  
                        :max="editedItem.fecha_orden"
                      ></v-date-picker>
                    </v-menu>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="6"
                    md="2"
                  >
                    <v-menu
                      v-model="menuFechaReferendo"
                      :close-on-content-click="false"
                      :nudge-left="50"
                      transition="fab-transition"
                      offset-y
                      min-width="auto"
                    >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field
                          v-model="fecha_referendo"
                          label="Fecha de refrendo"
                          prepend-inner-icon="mdi-calendar"
                          readonly
                          v-bind="attrs"
                          v-on="on"
                          color="#1A5276"
                          class="caption my-input"
                          dense
                        >
                        </v-text-field>
                      </template>
                      <v-date-picker
                        v-model="editedItem.fecha_referendo"
                        color="#1A5276"
                        locale="es"
                        class="caption"  
                        :min="editedItem.fecha_orden"
                        :max="nowDate"
                        @input="menuFechaReferendo = false"
                      ></v-date-picker>
                    </v-menu>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="2"
                  >
                    <v-menu
                      v-model="menuFechaPublicacion"
                      :close-on-content-click="false"
                      :nudge-right="40"
                      transition="fab-transition"
                      offset-y
                      min-width="auto"
                    >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field
                          v-model="fecha_publicacion"
                          label="Fecha de publicación"
                          prepend-inner-icon="mdi-calendar"
                          readonly
                          v-bind="attrs"
                          v-on="on"
                          color="#1A5276"
                          class="caption my-input"
                          dense
                        >
                        </v-text-field>
                      </template>
                      <v-date-picker
                        v-model="editedItem.fecha_publicacion"
                        color="#1A5276"
                        locale="es"
                        class="caption" 
                        :min="editedItem.fecha_referendo" 
                        :max="nowDate"
                        @input="menuFechaPublicacion = false"
                      >
                      </v-date-picker>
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
                        :disabled="desabilitarFechaFactura"
                      >
                      </v-text-field>
                    </template>
                    <v-date-picker
                      v-model="editedItem.fecha_factura"
                      @input="menuFechaFactura = false"
                      color="#1A5276"
                      locale="es"
                      class="caption my-input"  
                      :max="nowDate"
                      :min="editedItem.fecha_publicacion"
                    >
                    </v-date-picker>
                    </v-menu>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="3"
                  >
                    <v-text-field
                      v-model="editedItem.no_solicitud_linea"
                      type="number"
                      color="#1A5276"
                      maxlength="50"
                      label="N° de solicitud en línea*"
                      class="caption my-input"
                      autocomplete="off"
                      dense
                      :rules="$rules.required"
                    >
                    </v-text-field>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="3"
                  >
                  <v-text-field
                      v-model="editedItem.no_solicitud_bienes"
                      type="number"
                      color="#1A5276"
                      maxlength="50"
                      label="N° de solicitud de Bienes*"
                      class="caption my-input"
                      autocomplete="off"
                      dense
                      :rules="$rules.required"
                  ></v-text-field>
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
                    sm="4"
                  >
                    <v-autocomplete
                      v-model="editedItem.aprobado_por"
                      :items="empleados"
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
                    sm="2"
                  >
                    <v-text-field
                        v-model="editedItem.plazo_entrega"
                        type="number"
                        color="#1A5276"
                        min="1"
                        maxlength="3"
                        label="Plazo de entrega"
                        class="caption my-input validar"
                        autocomplete="off"
                        dense
                        @input="limpiarPlazoEntrega()"
                        :rules="editedItem.plazo_entrega !== '' ? numberRulePlazo : []"
                    >
                    </v-text-field>
                  </v-col>
                  
                  <v-col 
                    cols="12"
                    sm="2"
                  >
                    <v-autocomplete
                        v-model="editedItem.periodo_entrega"
                        :items="periodos"
                        item-text="descripcion"
                        item-value="id"
                        color="#1A5276"
                        min="1"
                        maxlength="3"
                        label="Periodo de entrega"
                        class="caption my-input"
                        autocomplete="off"
                        dense
                        no-data-text="No hay datos disponibles"
                        :disabled="editedItem.plazo_entrega == '' || editedItem.plazo_entrega <= 0"
                        :rules="editedItem.plazo_entrega > 0 ? $rules.required : []"
                    >
                    </v-autocomplete>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="2"
                  >
                    <v-menu
                      v-model="menuFechaAprox"
                      :close-on-content-click="false"
                      :nudge-right="40"
                      transition="fab-transition"
                      offset-y
                      min-width="auto"
                      color="blue darken-4"
                    >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field
                          v-model="fecha_aprox_entrega"
                          label="Fecha Aprox Entrega"
                          prepend-inner-icon="mdi-calendar"
                          readonly
                          v-bind="attrs"
                          v-on="on"
                          dense
                          class="caption"
                          color="#1A5276"
                          :disabled="editedItem.plazo_entrega == '' || editedItem.plazo_entrega <= 0"
                          :rules="editedItem.plazo_entrega >0 ? $rules.required : []"
                        >
                        </v-text-field>
                      </template>
                      <v-date-picker
                        v-model="editedItem.fecha_aprox_entrega"
                        @input="menuFechaAprox = false"
                        locale="es"
                        color="#1A5276"
                        :min="editedItem.fecha_publicacion"
                      >
                      </v-date-picker>
                    </v-menu>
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
                    ></v-textarea>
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
                v-for="(articulo, index) in editedItem.articulosCompras" 
                v-bind:key="articulo + index"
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

import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
import {mapState, mapActions} from 'vuex'
import CrearProveedores from '../components/CrearProveedores'
import CrearArticulos from '../components/CrearArticulos'
export default {
  name: 'SiFrontendOrdenCompra',
  components: {
   CrearProveedores,
   CrearArticulos
  },

  data() {
    return {
      formulario:1,
      btnRegistrar:false,
      editedIndex: -1,
      titulo: -1,
      botones:null,
      overlay:false,
      loader:null,
      dialogProveedor:false,
      dialogArticulo:false,
      datos:true,
      opacity:0,
      search:'',
      buscando: true,
      desabilitarFecha: true,
      desabilitarFechaFactura:true,
      mensaje: false,
      btnSiguiente:false,
      verifiOrden:false,
      verifivarNota:false,
      menuForden: false,
      menuFechaNota: false,
      menuFechaReferendo: false,
      menuFechaFactura: false,
      menuFechaAprox:false,
      menuFechaPublicacion:false,
      codProveedor: '',
      porcentajeITBMS:{},
      despacho:[],
      departamentos:[],
      empleados:[],
      codigoProveedor:[],
      editedItem:{
        orden_compra:'',
        fecha_orden:null,
        fecha_nota:null,
        fecha_referendo:null,
        fecha_factura:null,
        fecha_publicacion:null,
        fecha_aprox_entrega:null,
        no_factura:'',
        no_nota:'',
        no_solicitud_linea:'',
        no_solicitud_bienes:'',
        fk_solicitado:'',
        fk_seccion:'',
        fk_proveedor:'',
        aprobado_por:'',
        plazo_entrega:'',
        observacion:'',
        usuario:'',
        periodo_entrega:'',
        termino_entrega:'',
        sub_total:'',
        itbms:'',
        total:'',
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
          }
        ]
      },

      rulesOrden:
      [
        value => !!value || 'Campo obligatorio.',
        value => (value && value.length == 10) || 'El campo debe de tener maximo 10 caracteres',
        v => /^[0-9]+$/.test(v) || 'El campo debe de tener solo números',
      ],
      rulesNotas: 
      [
        value => !!value || 'Campo obligatorio.',
        v => /^['A-Za-z']+[-]+['A-Za-z']+[-]+['A-Za-z']+[-]+[0-9]+[-]+[0-9]/.test(v) || 'El campo debe de tener letras, numeros y guión',
        value => (value && value.length == 20) || 'El campo debe de tener maximo 20 caracteres',
      ],

      numberRulePlazo: 
      [
          value => !!value || 'Campo obligatorio.',
          v => v > 0 || 'El valor debe ser mayor a cero'
      ],

      numberRule: 
      [
          value => !!value || 'Campo obligatorio.',
          v => v > 0 || 'El valor debe ser mayor a cero'
      ],

      nowDate: new Date().toISOString().slice(0,10),
      periodos:
      [
        {
          descripcion:'DÍAS HÁBILES',
          id:'D'
        },

        { 
          descripcion:'MESES',
          id:'M'
        },

        {
          descripcion:'AÑOS',
          id:'A'
        }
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
    ...mapState(['loginDatos']),
    tituloFormulario () { 
      return this.titulo === -1 ? 'formulario de crear orden de compra' : ''
    },

    fecha_orden: {
      get() {
          return this.formatoFechaOrden(this.editedItem.fecha_orden)
      },
      set() {
          this.editedItem.fecha_orden = null
      }
    },

    fecha_nota: {
      get() {
          return this.formatoFechaNota(this.editedItem.fecha_nota)
      },
      set() {
          this.editedItem.fecha_nota = null
      }
    },

    fecha_referendo: { 
      get() {
          return this.formatoFechaReferendo(this.editedItem.fecha_referendo)
      },
      set() {
          this.editedItem.fecha_referendo = null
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

    fecha_publicacion: { 
      get() {
            return this.formatoFechaPublicacion(this.editedItem.fecha_publicacion)
        },
        set() {
            this.editedItem.fecha_publicacion = null
        }
    },

    fecha_aprox_entrega: {
      get() {
          return this.formatoFechaAproxEntrega(this.editedItem.fecha_aprox_entrega)
      },
      set() {
          this.editedItem.fecha_aprox_entrega = null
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
   this.mostrarInformacion()
  },

  methods: {
    ...mapActions(['mostrarSolicitudPendientes']),
    mostrarInformacion:function(){
      const codigo_despacho = localStorage.getItem('codigo_despacho');  
      if (!codigo_despacho) {
        this.$router.push({path:'/'})
      } 
      this.loginDatos.codigo_despacho = codigo_despacho
      this.mostrarPorcentajesActivos()
      this.mostrarDespacho()
      this.traerSessionDespacho()
      this.getNombreEmpleado()
      this.mostrarProveedor()
      this.mostrarArticulos()
      this.editedItem.articulosCompras = []
    },

   async mostrarArticulos () { 
      this.datos = true
      const respuesta = await API.get('vistasArticulos')
      this.desserts = respuesta.data.data
      this.datos = false
      return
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


   async getNombreEmpleado () { 
      const nombreEmpleados = localStorage.getItem('codigo_despacho',this.loginDatos.codigo_despacho);
      if (! this.loginDatos.codigo_despacho && ! nombreEmpleados) {
          return
      }
      this.loginDatos.codigo_despacho =   this.loginDatos.codigo_despacho || nombreEmpleados
      const response = await API.get('traerEmpleados/' + this.loginDatos.codigo_despacho)
      this.empleados = response.data.data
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

    desabilitar: function () { 
      this.desabilitarFecha = false
    },

    limpiarPlazoEntrega: function () { 
    
      if (this.editedItem.plazo_entrega == '') {
       this.editedItem.fecha_aprox_entrega = ''
       this.editedItem.periodo_entrega = ''
       this.editedItem.termino_entrega = ''
      }  
        
    },

    desabilitarFactura: function () { 
      this.desabilitarFechaFactura = false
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

    verificarOrdenCompraExiste:function(){
      if (this.editedItem.orden_compra.length === 10 ) {
        API
        .post('mostrar_orden_compra_existe', { 
          orden_compra: this.editedItem.orden_compra,
          id_solicitud:this.editedItem.id_solicitud
        })
        .then(res =>{
          let resp = res.data.data
          if (resp) {
            this.verifiOrden = true
            this.btnSiguiente = true
          } else {
            {
            this.verifiOrden = false
            this.btnSiguiente = false
          } 
          }
        })
      } else if (this.editedItem.orden_compra.toUpperCase().length <=19) {
        this.verifiOrden = false
        this.btnSiguiente = false
      }
        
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


    formatoFechaOrden (fechOrden) {
      if (!fechOrden) return null
        const [year, month, day] = fechOrden.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaNota (fechNota) {
      if (!fechNota) return null
        const [year, month, day] = fechNota.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaReferendo (fechReferendo) { 
      if (!fechReferendo) return null
        const [year, month, day] = fechReferendo.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaFactura (fechFactura) {
      if (!fechFactura) return null
        const [year, month, day] = fechFactura.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaPublicacion (fechPublicacion) { 
      if (!fechPublicacion) return null
        const [year, month, day] = fechPublicacion.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaAproxEntrega (fechAproxEntr) {
      if (!fechAproxEntr) return null
        const [year, month, day] = fechAproxEntr.split('-')
      return `${day}/${month}/${year}`
    },

    siguiente: function () { 
      if (this.$refs.validarDatosGenerales.validate()) {
          this.formulario = 2
      }
    },

  updateItem () {
    this.editedItem.articulosCompras.forEach((data, i) => {
      data.no_item = i + 1
      
    })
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
        
      })
     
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

  deleteFind: function(index) {
    this.editedItem.articulosCompras.splice(index, 1)
    this.updateItem()
  },

 

  crearProveedor:function(){
    this.overlay = true
      setTimeout(() => {
        this.overlay = false
        this.dialogProveedor = true
      }, 
        3000
      )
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

  cerrarModalProveedor: function () {
    this.dialogProveedor = false
   
  },

  cerrarModalArticulo: function () {
    this.dialogArticulo = false
  },

  registrar: function () {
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
          var plazo =  this.editedItem.plazo_entrega
          this.editedItem.plazo_entrega = parseInt(plazo)
         
          if (this.editedItem.periodo_entrega === 'D') {
            this.editedItem.termino_entrega = 'H'
          } else if (this.editedItem.periodo_entrega == 'A') {
            this.editedItem.termino_entrega = 'C'
          } else if (this.editedItem.periodo_entrega == 'M') {
            this.editedItem.termino_entrega = 'C'
          }
          this.editedItem.usuario = this.loginDatos.fk_usuario
          const datosOrden = async () => {
            try {
              const respuesta = await API.post('solicitud_compras', this.editedItem);
              if (respuesta.data.ok) {
                const {id_solicitud} = respuesta.data.data
                localStorage.setItem('id_solicitud', id_solicitud);
                this.mostrarSolicitudPendientes()
                this.$router.push({path:'/editar-orden-compra'});
                this.mensajeExistoso(respuesta.data.aprobado)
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
           return datosOrden();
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

  mensajeExistoso:function(aprobado){
    Swal.fire({
        icon: 'success',
        title: 'Genial!',
        text: aprobado,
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

#campoObligarorioOrden{
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size: 15px;
    color: black; 
}

.my-input input{
  text-transform: uppercase;
}

.correo input {
  text-transform: lowercase;
}

.custom-loader {
    animation: loader 1s infinite;
    display: flex;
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