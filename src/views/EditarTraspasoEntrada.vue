<template>
    <v-app  style="background:#D5DBDB;">
        <v-container>
        <v-alert 
            dense
            outlined 
            type="info"
            v-if="buscando"
        >
            Buscando...
        </v-alert>
                
        <v-alert 
            dense
            outlined 
            type="error"
            v-if="!buscando &&mensaje"
        >
        
        No se puede crear un <strong>movimiento</strong>, porque no existe ninguna<strong> ubicación con stock.</strong>
        </v-alert>
        <v-card 
            class="elevation-0 mt-5"
            v-if="!mensaje"
        >
        <v-toolbar class="elevation-0" id="cabeceraTituloMovimiento">
            <div>
                <h3 id="tituloMovimiento">{{titulo.toUpperCase()}} <span class="red--text"> No: {{editedItem.no_movimiento}}</span></h3>
            </div>
             <v-spacer></v-spacer>
            <v-btn 
                class="elevation-0 pa-md-3" 
                color="#1A5276" 
                text
                :loading="btnCargarImprimir"
                @click="imprimir()"
            >
            imprimir
            <v-icon>print</v-icon>
            </v-btn>

            <v-btn 
                class="elevation-0 pa-md-3" 
                color="#1A5276" 
                text
                :loading="btnConfirmar"
                :disabled="disabledConfirmar"
                @click="confirmar()"
            >
            confirmar
            <v-icon>check_circle_outline</v-icon>
            </v-btn>

            <v-btn 
                class="elevation-0 pa-md-3" 
                color="#1A5276" 
                text
                :loading="btnCancelar"
                @click="cancelar()"
            >
            cancelar
            <v-icon>close</v-icon>
            </v-btn>

            
        </v-toolbar>
        <v-divider></v-divider>
            <v-card-text>
                <v-stepper
                    v-model="e6"
                    vertical
                    class="elevation-0"
                >
                    <v-stepper-step
                        :complete="e6 > 1"
                        step="1"
                        color="#1A5276"
                    >
                    <h3 id="datosMovimiento">Datos Generales</h3>
                    </v-stepper-step>

                    <v-stepper-content step="1">
                                            
                        <v-card
                            class="elevation-0"
                        >
                            <v-card-text>
                                            
                            <v-form ref="validarDatosGenerales">
                            <span id="campoObligarorio">Campos Obligarorios*</span>
                                <v-row class="mt-2">

                                    <v-col 
                                        cols="12"
                                        sm="12"
                                    >
                                        <v-text-field
                                            v-model="editedItem.despacho_origen"
                                            label="Despacho de Origen*"
                                            color="#1A5276"
                                            autocomplete="off"
                                            class="caption my-input"
                                            dense
                                            readonly
                                            @input="getNombreSolicitadoPor()"
                                        >
                                        </v-text-field>
                                    </v-col>

                                  <!--   <v-col 
                                        cols="12"
                                        sm="12"
                                    >
                                    <v-autocomplete
                                        v-model="editedItem.fk_despacho_origen"
                                        label="Despacho de origen*"
                                        color="#1A5276"
                                        autocomplete="off"
                                        class="caption my-input"
                                        dense
                                        :items="despachos"
                                        item-text="descripcion"
                                        item-value="codigo"
                                        no-data-text="No hay datos disponibles"
                                        :rules="$rules.required"
                                        @change="getNombreSolicitadoPor()"
                                    >
                                    </v-autocomplete>
                                    </v-col> -->
                                                                    
                                    <v-col 
                                        cols="12"
                                        sm="12"
                                    >
                                        <v-text-field
                                            v-model="editedItem.despacho_destino"
                                            label="Despacho de destino*"
                                            color="#1A5276"
                                            autocomplete="off"
                                            class="caption my-input"
                                            dense
                                            readonly
                                            @change="getNombreEntregadoPor()"
                                        >
                                        </v-text-field>
                                    </v-col>

                                    <v-col 
                                        cols="12"
                                        sm="3"
                                    >
                                        <v-autocomplete
                                            v-model="editedItem.solicitado_por"
                                            label="Solicitado por*"
                                            color="#1A5276"
                                            :items="empleados"
                                            item-text="nombre_empleado"
                                            item-value="nombre_empleado"
                                            autocomplete="off"
                                            class="caption my-input"
                                            dense
                                            no-data-text="No hay datos disponibles"
                                            :rules="$rules.required"
                                            
                                        >
                                        </v-autocomplete>
                                    </v-col>

                                    <v-col
                                        cols="12"
                                        sm="6"
                                        md="3"
                                    >
                                    <v-menu
                                        v-model="menuFechaEntrega"
                                        :close-on-content-click="false"
                                        :nudge-left="90"
                                        transition="fab-transition"
                                        offset-y
                                        min-width="auto"
                                    >
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-text-field
                                        v-model="fecha_entrega"
                                        label="Fecha de entrega*"
                                        prepend-inner-icon="mdi-calendar"
                                        readonly
                                        v-bind="attrs"
                                        v-on="on"
                                        color="#1A5276"
                                        class="caption my-input"
                                        dense
                                        clearable
                                        :rules="$rules.required"
                                        ></v-text-field>
                                    </template>
                                    <v-date-picker 
                                        v-model="editedItem.fecha_entrega" 
                                        @input="menuFechaEntrega = false" 
                                        color="#1A5276" 
                                        locale="es" 
                                        class="caption my-input" 
                                        :min="nowDate">
                                    </v-date-picker
                                    >
                                    </v-menu>
                                    </v-col>

                                    <v-col cols="12" sm="3">
                                        <v-autocomplete 
                                            v-model="editedItem.entregado_por" 
                                            label="Entregado por*" 
                                            color="#1A5276" 
                                            autocomplete="off" 
                                            class="caption my-input" 
                                            dense no-data-text="No hay datos disponibles" 
                                            :items="empleadosAprobado" 
                                            item-text="nombre_empleado" 
                                            item-value="nombre_empleado"
                                            :rules="$rules.required"
                                        >
                                        </v-autocomplete>
                                    </v-col>

                                    <v-col cols="12" sm="3">
                                        <v-autocomplete 
                                            v-model="editedItem.recibido_por" 
                                            label="Recibido por" 
                                            color="#1A5276" 
                                            autocomplete="off" 
                                            class="caption my-input" 
                                            dense 
                                            no-data-text="No hay datos disponibles" 
                                            :items="empleados" 
                                            item-text="nombre_empleado" 
                                            item-value="nombre_empleado"
                                        >
                                        </v-autocomplete>
                                    </v-col>

                                    <v-col cols="12" sm="3">
                                        <v-autocomplete 
                                            v-model="editedItem.aprobado_por" 
                                            label="Aprobado por" 
                                            color="#1A5276" 
                                            autocomplete="off" 
                                            class="caption my-input" 
                                            dense 
                                            no-data-text="No hay datos disponibles" 
                                            :items="empleados" 
                                            item-text="nombre_empleado" 
                                            item-value="nombre_empleado"
                                        >
                                        </v-autocomplete>
                                    </v-col>

                                   <!--  <v-col 
                                        cols="12"
                                        sm="3"
                                    >
                                        <v-autocomplete
                                            v-model="editedItem.aprobado_por"
                                            label="Aprobado por*"
                                            color="#1A5276"
                                            autocomplete="off"
                                            class="caption my-input"
                                            dense
                                            no-data-text="No hay datos disponibles"
                                            :items="empleadosAprobado"
                                            item-text="nombre_empleado"
                                            item-value="nombre_empleado"
                                            :rules="$rules.required"
                                        >
                                        </v-autocomplete>
                                    </v-col>
 -->

                                    <v-col cols="12" sm="3">
                                        <v-autocomplete 
                                            v-model="editedItem.uibp_origen" 
                                            label="Bienes Patrimoniales de origen" 
                                            color="#1A5276" autocomplete="off" 
                                            class="caption my-input" 
                                            dense no-data-text="No hay datos disponibles" 
                                            :items="empleadosBienes" 
                                            item-text="trim(nombre_empleado)"
                                            item-value="nombre_empleado"
                                        >
                                        </v-autocomplete>
                                    </v-col>

                                    <v-col cols="12" sm="3">
                                        <v-autocomplete 
                                            v-model="editedItem.uibp_destino" 
                                            label="Bienes Patrimoniales de destino" 
                                            color="#1A5276" 
                                            autocomplete="off" 
                                            class="caption my-input" 
                                            dense no-data-text="No hay datos disponibles" 
                                            :items="empleadosBienes" 
                                            item-text="trim(nombre_empleado)"
                                            item-value="nombre_empleado">
                                        </v-autocomplete>
                                    </v-col>
                                    <v-col cols="12" sm="12">
                                        <v-textarea 
                                            v-model="editedItem.observacion" 
                                            name="input-7-1" 
                                            label="Observación" 
                                            class="caption my-input" 
                                            color="#1A5276" 
                                            hint="La observación solo puede ser menos de 300 caracteres." 
                                            no-resize rows="2" 
                                            dense 
                                            :counter="300" 
                                            maxlength="300" 
                                            autocomplete="off"
                                        >
                                        </v-textarea>
                                    </v-col>
                                </v-row>
                            </v-form>
                            </v-card-text>
                        </v-card>
                        <v-btn color="#1A5276" class="elevation-0 white--text" @click="btnSiguiente()">
                            siguiente
                            <v-icon class="mx-1">skip_next</v-icon>
                        </v-btn>

                        <v-btn
                            color="#1A5276"
                            class="mx-3 elevation-0 white--text"
                            :loading="btnEditarDatosGenerales"
                            @click="guardarDatosGenerales()"
                        >
                        guardar datos generales
                        </v-btn>
                    </v-stepper-content>

                <v-stepper-step :complete="e6 > 2" step="2" color="#1A5276">
                    <h3 id="datosMovimiento">Detalles</h3>
                </v-stepper-step>

                <v-stepper-content step="2">
                    <v-card class="mb-12 elevation-0">

                        <v-form ref="validarDetalle">
                            <v-toolbar class="elevation-0">
                                <div>
                                    <h3 class="text-md-body-1 font-weight-medium">Artículos a Transferir</h3>
                                </div>
                            </v-toolbar>
                            <v-overlay :value="overlay" :opacity="opacity">
                                <v-progress-circular indeterminate size="200" color="#1A5276" dark width="15">
                                </v-progress-circular>
                            </v-overlay>

                            <div v-for="(articulo, index) in editedItem.articulosMovimiento" :key="index + articulo">
                                <v-toolbar class="mt-2 elevation-1" style="border-bottom:1px solid black">
                                    <h3 class="mt-3 red--black">N° {{articulo.no_item}}</h3>
                                </v-toolbar>
                                <v-container>


                                    <v-row class="mt-3">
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

                                        <span class="mx-3">Número Activo
                                                            <p>{{articulo.numero_activo}}</p>
                                                        </span>

                                        <span class="mx-3">Número Serie
                                                            <p>{{articulo.numero_serie}}</p>
                                                        </span>

                                        <span class="mx-3">Localización Origen
                                                            <p>{{articulo.localizacion}}</p>
                                                        </span>

                                        <v-col cols="12" sm="3">
                                            <v-autocomplete v-model="articulo.fk_localizacion_destino" color="#1A5276" label="Localización de destino" autocomplete="off" class="caption my-input" dense no-data-text="No hay datos disponibles" :items="localizaciones_destino" item-text="localizacion"
                                                item-value="id_localizacion" :rules="$rules.required" :value="articulo.fk_localizacion_destino" @change="mostrarDepositoDestino(articulo)">
                                            </v-autocomplete>
                                        </v-col>

                                        <v-col 
                                        cols="12" 
                                        sm="1"
                                        >
                                            <v-text-field 
                                            v-model="articulo.cantidad" 
                                            label="Cantidad*" 
                                            color="#1A5276" 
                                            autocomplete="off" 
                                            class="caption my-input" 
                                            dense 
                                            type="number" 
                                            min="1" 
                                            :max="articulo.cantidad_stock"
                                            :rules="numberRule" 
                                            :disabled="articulo.fk_detalle_origen > 0 || articulo.cantidadDisabled"
                                            @input="verificarCantidadMovimiento(index)"
                                            >
                                            </v-text-field>
                                        </v-col>

                                        <v-alert v-if="articulo.alert" text dense type="error" class="mx-5">
                                            La cantidad no debe ser mayor de {{articulo.cantidad_pendiente_en_movimiento}}
                                        </v-alert>

                                        <v-col cols="12" sm="12">
                                            <v-textarea v-model="articulo.observaciones" name="input-7-1" label="Observación" class="caption my-input mt-3" color="#1A5276" hint="La observación solo puede ser menos de 200 caracteres." no-resize rows="2" dense :counter="200" maxlength="200" autocomplete="off"></v-textarea>
                                        </v-col>
                                    </v-row>

                                    <v-row>
                                    <div>
                                        <v-tooltip right>
                                            <template v-slot:activator={on,attrs}>
                                                <v-btn 
                                                    class="white--text elevation-0 mt-3"
                                                    color="red"
                                                    text
                                                    v-on="on"
                                                    v-bind="attrs"
                                                    @click="quitarArticulo(index,articulo)"
                                                >
                                                <v-icon class="mx-1">delete_forever</v-icon>
                                                    eliminar
                                                </v-btn>
                                            </template>
                                            <span>Eliminar de la fila</span>
                                        </v-tooltip>
                                    </div>
                                    </v-row>
                                </v-container>
                            </div>
                        </v-form>

                        <v-divider class="mt-5"></v-divider>

                        <v-toolbar class="elevation-0" height="100px">
                            <div class="text-center">
                                <h3 class="text-md-body-1 font-weight-medium">Artículos en Localización de Origen</h3>
                            </div>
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
                                    class="caption my-input" 
                                    color="#1A5276" 
                                    append-icon="mdi-magnify" 
                                    clearable
                                >
                                </v-text-field>
                            </v-col>
                        </v-toolbar>

                        <v-data-table 
                            class="mt-3 elevation-0" 
                            no-data-text="No hay artículos para mostrar" 
                            :footer-props="{itemsPerPageText: 'Artículos por páginas'}" 
                            no-results-text="No se encontro ningún resultado" 
                            :items-per-page="5" 
                            :headers="headers" 
                            :items="desserts"
                            :search="search" 
                            :loading="datos" 
                            loading-text="Cargando por favor espere..."
                        >
                        <template v-slot:[`item.actions`]="{item}">
                            <div  v-if="item.cantidad_stock != item.cantidad_en_movimiento">
                                <v-tooltip right v-if="item.detalle == 'NO'">
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn
                                            text
                                            small
                                            fab
                                            color="#1A5276"
                                            v-on="on"
                                            v-bind="attrs"
                                            class="elevation-0"
                                            @click="elegirArticulo(item)"
                                        >
                                            <v-icon>add</v-icon>
                                        </v-btn>
                                    </template>
                                <span>Agregar artículo</span>
                                </v-tooltip>

                                <v-tooltip right v-if="item.detalle == 'SI'">
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn
                                            text
                                            small
                                            v-on="on"
                                            color="primary"
                                            v-bind="attrs"
                                            class="elevation-0"
                                            @click="bucarArticulo(item)"
                                        >  
                                        <v-icon>search</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>Buscar por detalle</span>
                                </v-tooltip>
                            </div>
                        </template>
                        </v-data-table>

                    </v-card>
                    <v-card-actions>
                        <v-btn 
                            color="#1A5276" 
                            class="elevation-1 
                            white--text" 
                            @click="e6 = 1"
                        >
                        <v-icon>skip_previous</v-icon>
                            atras
                        </v-btn>
                        <v-btn 
                            color="#2E86C1"
                            class="mx-3 elevation-0 white--text"
                            :loading="btnRegistrarCargando"
                            :disabled="btnDisabledRegistrar"
                            @click="btnGuardarDetalles()"
                        >
                       guardar detalles
                    </v-btn>
                    </v-card-actions>
                </v-stepper-content>
                </v-stepper>


            <v-dialog 
                v-model="dialogArticulosDetalle" 
                max-width="1200px" 
                persistent 
                transition="fab-transition"
            >
                <v-card>
                    <v-toolbar class="elevation-1">
                        <v-spacer></v-spacer>
                        <v-btn 
                            class="elevation-1" 
                            text 
                            outlined 
                            sm 
                            @click="salirModalDetalle()"
                        >
                            cerrar
                        </v-btn>
                    </v-toolbar>

                    <v-card-title class="text-md-body-1 font-weight-medium mt-3">
                        Detalle del Artículo
                    </v-card-title>

                    <v-divider></v-divider>

                    <v-card-text>
                        <v-toolbar class="elevation-0 mt-5">
                            <v-spacer></v-spacer>
                            <v-col cols="3" sm="3">
                                <v-text-field 
                                    v-model="buscarArticulo" 
                                    label="Buscar" 
                                    single-line dense 
                                    hide-details 
                                    class="caption my-input" 
                                    color="#1A5276" 
                                    clearable 
                                    placeholder="Buscar" 
                                    append-icon="mdi-magnify"
                                >
                                </v-text-field>
                            </v-col>
                        </v-toolbar>
                        <v-data-table 
                            class="mt-3 elevation-0" 
                            no-data-text="No hay detalle para mostrar" 
                            :footer-props="{itemsPerPageText: 'Detalle por páginas'}" 
                            no-results-text="No se econtro ningún resultado" 
                            :items-per-page="5" 
                            :headers="camposDetalle" 
                            :items="detallesArticulos"
                            :search="buscarArticulo" 
                            :loading="datosDetalle" 
                            loading-text="Cargando por favor espere...">
                            <template v-slot:[`item.acciones`]="{item}">
                                <v-tooltip right>
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn
                                            text
                                            fab
                                            small
                                            v-on="on"
                                            v-bind="attrs"
                                            color="#1A5276"
                                            class="elevation-0"
                                            @click="elegirDetalle(item)"
                                        >
                                        <v-icon>edit</v-icon>
                                        </v-btn>
                                    </template>
                                <span>Elegir item</span>
                                </v-tooltip>
                            </template>
                        </v-data-table>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-switch color="blue darken-4" 
                        v-model="elegirTodoDetalle" 
                        :label="`Elegir todo`" 
                        v-if="btnElegirTodo" 
                        @click="elegirTodoPorDetalle()"
                    >
                    </v-switch>
                    </v-card-actions>
                </v-card>
            </v-dialog>
            </v-card-text>
        </v-card>
        </v-container>
    </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
    import { jsPDF } from "jspdf";
    import autoTable from 'jspdf-autotable'
    import API from '@/api'
    import {
        mapState
    } from 'vuex'
    import {
        mapActions
    } from 'vuex'
    import 'sweetalert2/dist/sweetalert2.min.css';
    export default {


        data() {
            return {
                fechaData: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
                editedIndex: -1,
                btnConfirmar:false,
                disabledConfirmar:false,
                btnCancelar:false,
                btnElegirTodo: false,
                btnCargarImprimir:false,
                btnEditarDatosGenerales:false,
                editeTitulo: -1,
                ocultarFormulario: true,
                verificarBusqueda: [],
                elegirTodoDetalle: false,
                e6: 1,
                idUbicacionExiste: '',
                loader: null,
                btnLoadingArticulos: false,
                overlay: false,
                fila: null,
                detalleFila: null,
                btnRegistrarCargando: false,
                btnBuscarCargando: false,
                dialogArticulosDetalle: false,
                search: '',
                datos: true,
                datosDetalle: true,
                buscarArticulo: '',
                localizaciones_predeterminada: {},
                opacity: 0,
                verificar: true,
                buscando: true,
                mensaje: false,
                verificarCantidad: '',
                menuFechaN: false,
                modalFechaNota: false,
                menuFechaNota: false,
                mensajeLocalizacion: false,
                mensajeDetalleArticulo: false,
                btnDisabledRegistrar: false,
                menuFechaEntrega: false,
                nowDate: new Date().toISOString().slice(0, 10),
                date: new Date(),

                headers: 
                [
                    {text: 'Localización de origen',value: 'localizacion'}, 
                    {text: 'Deposito',value: 'deposito'}, 
                    {text: 'Código',value: 'codigo'}, 
                    {text: 'Articulo',value: 'descripcion'}, 
                    {text: '¿Tiene detalle?',value: 'detalle'}, 
                    {text: 'Stock',value: 'cantidad_stock'}, 
                    {text: 'En movimiento',value: 'cantidad_en_movimiento'}, 
                    {text: 'Acciones',value: 'actions'}, 
                ],

                camposDetalle: 
                [
                    {text: 'Código',value: 'codigo'}, 
                    {text: 'Artículo',value: 'descripcion'}, 
                    {text: 'Localización',value: 'localizacion'},
                    {text: 'Número activo',value: 'numero_activo'}, 
                    {text: 'Número de serie',value: 'numero_serie'}, 
                    {text: 'Color',value: 'color'}, 
                    {text: 'Elegir',value: 'acciones',sortable: false},

                ],


                desserts: [],
                despachos: [],
                empleados: [],
                lugar_bienes:{},
                empleadosAprobado: [],
                empleadosBienes: [],
                detallesArticulos: [],
                localizaciones_destino: [],
                editedItem: {
                    fk_despacho_origen: '',
                    fk_despacho_destino: '',
                    despacho: '',
                    solicitado_por: '',
                    entregado_por: '',
                    uibp_origen: '',
                    uibp_destino: '',
                    observacion: '',
                    tipo_movimiento: 'TRE',
                    fecha_entrega: null,
                    usuario_crea: '',
                    despacho_destino: '',
                    recibido_por: '',
                    aprobado_por:'',
                    articulosMovimiento: [{
                        fk_localizacion: '',
                        localizacion: '',
                        codigo: '',
                        descripcion: '',
                        cantidad_detalle: '',
                        marca: '',
                        modelo: '',
                        cantidad: '',
                        deposito_origen: '',
                        cantidad_stock: '',
                        no_item: 1,
                        id_detalle_articulo: '',
                        ocultarDetalleDestino: true,
                        ocultarDetalleOrigen: true,
                        alert: false,
                        id_ubicacion: '',
                        deposito_destino: '',
                        localizacion_destino: '',
                        fk_localizacion_destino: '',
                        numero_activo: '',
                        numero_serie: '',
                        observaciones: '',
                        despacho_destino: '',
                        cantidadDisabled: false,
                        cantidad_en_movimiento: '',
                        cantidad_pendiente_en_movimiento: '',

                    }]
                },

                datosGenerales:{
                    id_movimiento_enc:'',
                    fk_despacho_origen:'',
                    fk_despacho_destino:'',
                    tipo_movimiento: 'TRS',
                    solicitado_por:'',
                    recibido_por:'',
                    entregado_por:'',
                    uibp_origen:'',
                    uibp_destino:'',
                    observacion:'',
                    fecha_entrega:null,
                    usuario: '',
                    aprobado_por:'',
                },

                 datosImprimir:{
                    pais:'REPÚBLICA DE PANAMÁ',
                    procuraduria:'PROCURADURÍA GENERAL DE LA NACIÓN',
                    secretaria:'SECRETARIA ADMINISTRATIVA',
                    departamento:'DEPARTAMENTO DE BIENES PATRIMONIALES',
                    remesas:'REMESA INTERNA DE BIENES',
                    fecha:'Fecha:',
                    fecha_imprimir:'Fecha',
                    dia:'Día',
                    mes:'Mes',
                    anio:'Año',
                    temporal:'TEMPORAL',
                    definitivo:'DEFINITIVO',
                    equis:'X',
                    numero:'Núm.:',
                    transferir:'ESTADO PRESENTE DEL ACTIVO A TRASNFERIR',
                    destino:'DESTINO',
                    sede:'Sede, Provincial, Regional u Otra:',
                    unidad:'Unidad Administrativa o Judicial:',
                    encargado:'Encargado de la Unidad Administrativa o Judicial:',
                    funcionario:'Funcionario de Bienes Patrimoniales o Enlace:',
                    entrega_bien:'Entrega del Bien',
                    recibe_bien:'Recibe el Bien',
                    uibp:'Enlace de la UIBP Sede o Regional',
                    validado:'Validado por: (sello y firma)',
                    requisito:'*REQUISITO: REMITIR ORIGINAL FIRMADO Y SELLADO POR LA UNIDAD CEDENTE Y LA RECEPTORA AL DEPARTAMENTO DE BIENES PATRIMONIALES, UBICADO EN '
             },

                numberRule: [
                    value => !!value || 'Campo obligatorio.',
                    v => v > 0 || 'El valor debe ser mayor a cero'
                ],
            };
        },

        mounted() {
            this.verificarExisteCantidadStock();
            //this.getNombreSolicitadoPor();
            this.mostrarDespachoOrigen();
            this.mostrarTraspaso();


        },

        watch: {

            loader() {
                const l = this.loader
                this[l] = !this[l]

                setTimeout(() => (this[l] = false), 1000)
                this.loader = null
            },

        },

        computed: {
            ...mapState(['loginDatos']),
            titulo() {
                return this.editeTitulo === -1 ? 'editar traspaso de entrada' : ''
            },

            cantArrayArticulo() {
                return this.editedItem.articulosMovimiento.length
            },

            fecha_entrega: {
                get() {
                    return this.formatoFechaEntrega(this.editedItem.fecha_entrega)
                },
                set() {
                    this.editedItem.fecha_entrega = null
                }
            },

            fecha_documento: {
                get() {
                    return this.formatoFechaDoc(this.editedItem.fecha_doc)
                },
                set() {
                    this.editedItem.fecha_doc = null
                }
            },

            fecha_impresion () {
                return this.formatDate(this.fechaData)
            },


        },

        methods: {

            mostrarTraspaso:function(){
                const traspaso = localStorage.getItem('id_movimiento_enc');
                if (!traspaso) {
                    this.$router.push({path:'/listado_de_traspaso'}) 
                }

                API
                .get('mostrar_movimiento_pendiente_por_detalle_de_entrada/' + traspaso)
                .then(respuesta => {
                let {data} = respuesta.data
                console.log(this.editedItem = data);
                this.getNombreSolicitadoPor()
                this.mostrarEmpleadosBienesPatrimoniales();
                this.mostrarDireccionBienes()

                 for (let index = 0; index < this.editedItem.articulosMovimiento.length; index++) {
                    this.editedItem.articulosMovimiento[index].no_item =  index + 1;
                    var cantidad_en_movimiento = this.editedItem.articulosMovimiento[index].cantidad_en_movimiento
                    var stock = this.editedItem.articulosMovimiento[index].cantidad_stock
                    var id_articulo = this.editedItem.articulosMovimiento[index].id_articulo
                    var stock_destino = this.editedItem.articulosMovimiento[index].stock_destino
                    var ubicacion_destino = this.editedItem.articulosMovimiento[index].ubicacion_destino
                    this.editedItem.articulosMovimiento[index].ubicacion_destino = parseInt(ubicacion_destino)
                    this.editedItem.articulosMovimiento[index].stock_destino = parseInt(stock_destino)
                    this.editedItem.articulosMovimiento[index].id_articulo = parseInt(id_articulo)
                    this.editedItem.articulosMovimiento[index].cantidad_en_movimiento = parseInt(cantidad_en_movimiento)
                    this.editedItem.articulosMovimiento[index].cantidad_stock = parseInt(stock)
                    this.editedItem.articulosMovimiento[index].cantidad_pendiente_en_movimiento = stock - cantidad_en_movimiento
                }
            })
            },

            guardarDatosGenerales:function(){
            if (this.$refs.validarDatosGenerales.validate()) {
                this.loader = 'btnEditarDatosGenerales'
                this.datosGenerales.fk_despacho_origen =  this.editedItem.fk_despacho_origen
                this.datosGenerales.fk_despacho_destino = this.loginDatos.codigo_despacho
                this.datosGenerales.solicitado_por = this.editedItem.solicitado_por
                this.datosGenerales.recibido_por = this.editedItem.recibido_por
                this.datosGenerales.entregado_por = this.editedItem.entregado_por
                this.datosGenerales.uibp_origen = this.editedItem.uibp_origen
                this.datosGenerales.uibp_destino = this.editedItem.uibp_destino
                this.datosGenerales.observacion = this.editedItem.observacion
                this.datosGenerales.fecha_entrega = this.editedItem.fecha_entrega
                this.datosGenerales.usuario = this.loginDatos.fk_usuario
                //this.datosGenerales.aprobado_por = this.editItem.aprobado_por
                this.datosGenerales.id_movimiento_enc = this.editedItem.id_movimiento_enc
                const sendGetRequest = async () => {
                try {
                    const respuesta = await API.put('editar_datos_generales_movimiento', this.datosGenerales);
                    if (respuesta.data.ok) {
                        this.mensajeGudararDatosGenerales(respuesta.data.aprobado)
                        this.mostrarTraspaso()
                    } else if (respuesta.data.ok == false) {
                        this.mensajeErrorGuardarDatosGenerales(respuesta.data.mensajeError)
                    }
                } catch (err) {
                    // Handle Error Here
                    if (err) {
                        Swal.fire({
                        icon: 'error',
                        title: 'Hubo un error',
                        text: 'Hubo un error, consulte con el Administrador del sistema',
                        showConfirmButton: false,
                        timer: 1500
                        })
                    }
                   
                }
            };
             
                return sendGetRequest();
               
            }
        },

        mensajeGudararDatosGenerales:function(aprobado){
            Swal.fire({
                icon: 'success',
                title: 'Genial!',
                text: aprobado,
                showConfirmButton: false,
                timer: 1500
            })
        },

         mensajeErrorGuardarDatosGenerales:function(mensajeError) {
            Swal.fire( 
                { 
                icon:'error',
                title:mensajeError,
                confirmButtonColor:'#B71C1C',
                showConfirmButton: false,
                timer: 1500
                }
            )

        },
            
        ...mapActions('Traspaso', ['mostrarTraspasoMovimientosPendientes']),
        verificarExisteCantidadStock: function() {
            const codigo_despacho = localStorage.getItem('codigo_despacho');

            if (!codigo_despacho) {
                this.$router.push({
                    path: '/'
                })
            }

            this.loginDatos.codigo_despacho = codigo_despacho
            this.buscando = false
            this.mensaje = false
            this.mostrarEmpleadosBienesPatrimoniales();
            this.editedItem.articulosMovimiento = []

            },


            formatoFechaEntrega(fechEntrega) {
                if (!fechEntrega) return null

                const [year, month, day] = fechEntrega.split('-')
                return `${day}/${month}/${year}`
            },

            getNombreSolicitadoPor: function() {


                if (!this.editedItem.fk_despacho_origen) {
                    return
                }

                API
                    .get('verificar_existe_cantidad_stock_ubicacion/' + this.editedItem.fk_despacho_origen)
                    .then(respuesta => {

                        this.editedItem.despacho_destino = this.loginDatos.descripcion;
                        this.editedItem.fk_despacho_destino = this.loginDatos.codigo_despacho;
                        if (respuesta.data.data == 0) {
                            this.mensaje = true
                            this.buscando = false
                        } else {
                            this.buscando = false
                            this.mensaje = false
                        }

                        this.datos = true
                        API
                            .get('buscar_articulos_en_localizacion_por_despacho/' + this.editedItem.fk_despacho_origen)
                            .then(respuesta => {
                                this.desserts = respuesta.data.data
                                this.datos = false
                            })

                    })

                API
                    .get('traerEmpleados/' + this.loginDatos.codigo_despacho)
                    .then(respuesta => this.empleados = respuesta.data.data)

                API
                    .get('traerEmpleados/' + this.editedItem.fk_despacho_origen)
                    .then(respuesta => this.empleadosAprobado = respuesta.data.data)

                API
                    .get('mostrar_localizaciones_para_el_movimiento_despacho_destino/' + this.loginDatos.codigo_despacho)
                    .then(res => {
                        console.log(this.localizaciones_destino = res.data.data);
                    })

            },

            getNombreEntregadoPor: function() {
                const nombreEmpleados = localStorage.getItem('codigo_despacho', this.loginDatos.codigo_despacho);
                if (!this.loginDatos.codigo_despacho && !nombreEmpleados) {
                    return
                }
                this.loginDatos.codigo_despacho = this.loginDatos.codigo_despacho || nombreEmpleados
                API
                    .get('traerEmpleados/' + this.editedItem.fk_despacho_destino)
                    .then(respuesta => this.empleadosAprobado = respuesta.data.data)
            },


            mostrarDespachoOrigen: function() {
                API
                    .get('despacho_origen_por_movimientos_entrada/' + this.loginDatos.codigo_despacho)
                    .then(respuesta => this.despachos = respuesta.data.data)
            },

            salirModalDetalle: function() {
                this.dialogArticulosDetalle = false
                this.elegirTodoDetalle = false
            },

            mostrarEmpleadosBienesPatrimoniales: function() {
                API
                    .get('traer_empleados_bienes_patrimoniales')
                    .then(respuesta => this.empleadosBienes = respuesta.data.data)
            },


            elegirArticulo: function(item) {
                let {articulosMovimiento} = this.editedItem
                let cant = articulosMovimiento.filter(data =>data.fk_ubicacion_origen === item.id_ubicacion)
                if (cant.length > 0) {
                    Swal.fire({
                        icon: 'info',
                        title: 'Ya existe en la lista de artículos a transferir',
                        showConfirmButton: false,
                        timer: 1500
                    })
                } else {
                    API
                        .get('localizacion_prederteminada/' + this.editedItem.fk_despacho_destino)
                        .then(respuesta => {
                            this.editedItem.articulosMovimiento.push({
                                fk_localizacion_origen: item.fk_localizacion,
                                localizacion: item.localizacion,
                                codigo: item.codigo,
                                descripcion: item.descripcion,
                                marca: item.marca,
                                modelo: item.modelo,
                                cantidad: item.cantidad_stock - item.cantidad_en_movimiento,
                                deposito_origen: '',
                                cantidad_stock: item.cantidad_stock,
                                fk_ubicacion_origen :item.id_ubicacion,
                                fk_detalle_origen: '',
                                ocultarDetalleDestino: false,
                                ocultarDetalleOrigen: false,
                                alert: false,
                                no_item: this.cantArrayArticulo + 1,
                                deposito_destino: '',
                                fk_localizacion_destino: respuesta.data.data.id_localizacion,
                                localizacion_destino: respuesta.data.data,
                                numero_activo: '',
                                numero_serie: '',
                                observaciones: '',
                                cantidad_en_movimiento: item.cantidad_en_movimiento,
                                cantidad_pendiente_en_movimiento: item.cantidad_stock - item.cantidad_en_movimiento

                            })
                            this.disabledConfirmar = true

                        });
                }

            },


            bucarArticulo: function(item) {
                this.loader = 'btnBuscarCargando'
                this.datosDetalle = true
                this.mensajeDetalleArticulo = false

                API
                    .get('mostrar_articulos_en_detalle_de_articulo_por_ubicacion/' + item.id_ubicacion)
                    .then(respuesta => {
                        this.datosDetalle = true
                        this.detallesArticulos = respuesta.data.data;

                        this.detallesArticulos = this.detallesArticulos
                        this.editedItem.articulosMovimiento.forEach(select => {
                            this.detallesArticulos = this.detallesArticulos.filter(temp => select.id_detalle_articulo !== temp.id_detalle_articulo)
                        })

                        if (this.detallesArticulos.length == 0) {
                            Swal.fire({
                                icon: 'info',
                                title: 'Ya se agrego todo el detalle de este artículo.',
                                showConfirmButton: false,
                                timer: 1500
                            })
                            this.dialogArticulosDetalle = false
                            this.disabledConfirmar = false
                        } else {
                            this.dialogArticulosDetalle = true
                            this.disabledConfirmar = true
                        }

                        this.datosDetalle = false
                        this.verificarBusqueda = this.detallesArticulos;
                        if (this.detallesArticulos.length == 1) {
                            this.btnElegirTodo = false
                        } else if (this.detallesArticulos.length > 1) {
                            this.btnElegirTodo = true
                        }
                    })

            },

            mostrarDireccionBienes:function(){
                API 
                .get('mostrar_direccion_actual_bienes_patrimoniales')
                .then(respuesta=>this.lugar_bienes = respuesta.data.data.direccion_bienes)
            },

            elegirDetalle: function(item) {

                let {
                    articulosMovimiento
                } = this.editedItem
                let verificar = articulosMovimiento.filter(data => data.id_detalle_articulo === item.id_detalle_articulo)
                if (verificar.length > 0) {
                    Swal.fire({
                        icon: 'info',
                        title: 'Ya existe en la lista de artículos a transferir',
                        showConfirmButton: false,
                        timer: 1500
                    })
                } else {

                    API
                        .get('localizacion_prederteminada/' + this.editedItem.fk_despacho_destino)
                        .then(respuesta => {
                            this.editedItem.articulosMovimiento.push({
                                fk_localizacion_origen: item.fk_localizacion,
                                localizacion: item.localizacion,
                                codigo: item.codigo,
                                descripcion: item.descripcion,
                                marca: item.marca,
                                modelo: item.modelo,
                                cantidad: 1,
                                deposito_origen: '',
                                fk_ubicacion_origen :item.id_ubicacion,
                                fk_detalle_origen: item.id_detalle_articulo,
                                ocultarDetalleDestino: false,
                                ocultarDetalleOrigen: false,
                                alert: false,
                                no_item: this.cantArrayArticulo + 1,
                                deposito_destino: '',
                                fk_localizacion_destino: respuesta.data.data.id_localizacion,
                                localizacion_destino: respuesta.data.data,
                                numero_activo: item.numero_activo,
                                numero_serie: item.numero_serie,
                                observaciones: '',
                                cantidadDisabled: true
                            })
                            this.detallesArticulos.splice(item, 1)
                            if (this.detallesArticulos.length == 0) {
                                this.dialogArticulosDetalle = false
                                this.btnElegirTodo = false
                            } else if (this.detallesArticulos.length == 1) {
                                this.dialogArticulosDetalle = true
                                this.btnElegirTodo = false
                            }
                        })


                }

            },

            elegirTodoPorDetalle: function() {
                if (this.elegirTodoDetalle == true) {
                    Swal.fire({
                        title: '¿Estas seguro de elegir todo?',
                        icon: 'question',
                        showCancelButton: true,
                        confirmButtonColor: '#3085d6',
                        cancelButtonColor: '#d33',
                        confirmButtonText: 'Sí',
                        cancelButtonText: 'No'
                    }).then(async(result) => {
                        if (result.isConfirmed) {
                            let detalle = this.detallesArticulos
                            for (let i = 0; i < this.detallesArticulos.length; i++) {
                                detalle[i].cantidad = 1
                                await API
                                    .get('localizacion_prederteminada/' + this.editedItem.fk_despacho_destino)
                                    .then(respuesta => {
                                        const {
                                            id_localizacion
                                        } = respuesta.data.data
                                        detalle[i].fk_localizacion_destino = id_localizacion
                                        detalle[i].localizacion_destino = id_localizacion
                                        detalle[i].cantidadDisabled = true
                                        detalle[i].observaciones = ''
                                        detalle[i].no_item = this.cantArrayArticulo + 1
                                    })

                                this.editedItem.articulosMovimiento.push(detalle[i])

                            }

                            this.elegirTodoDetalle = false
                            this.dialogArticulosDetalle = false
                        } else if (result.dismiss) {
                            this.elegirTodoDetalle = false
                        }
                    })
                }
            },
            formatoFechaDoc(fechDoc) {
                if (!fechDoc) return null

                const [year, month, day] = fechDoc.split('-')
                return `${day}/${month}/${year}`
            },

            formatDate:function (date) {
                if (!date) return null

                const [year, month, day] = date.split('-')
                return `${day}/${month}/${year}`
            },

            verificarCantidadMovimiento: function(index) {
                var cantidad_solicitar = this.editedItem.articulosMovimiento[index].cantidad_stock
            this.editedItem.articulosMovimiento[index].cantidad_stock = parseInt(cantidad_solicitar)
            if (this.editedItem.articulosMovimiento[index].cantidad > cantidad_solicitar) {
                this.btnDisabledRegistrar = true
                this.editedItem.articulosMovimiento[index].alert = true
                this.$set(
                    this.editedItem.articulosMovimiento,
                    index,
                    this.editedItem.articulosMovimiento[index]
                );
            } else if (this.editedItem.articulosMovimiento[index].cantidad_pendiente_en_movimiento == cantidad_solicitar) {
                this.btnDisabledRegistrar = false
                this.editedItem.articulosMovimiento[index].alert = false
                this.$set(
                    this.editedItem.articulosMovimiento,
                    index,
                    this.editedItem.articulosMovimiento[index]
                );
            } else if (this.editedItem.articulosMovimiento[index].cantidad_pendiente_en_movimiento < cantidad_solicitar) {
                this.btnDisabledRegistrar = false
                this.editedItem.articulosMovimiento[index].alert = false
                this.$set(
                    this.editedItem.articulosMovimiento,
                    index,
                    this.editedItem.articulosMovimiento[index]
                );
            } 
            },


            quitarArticulo: function(index,articulo) {
                if (articulo.id_movimiento_det) {
                    if (this.editedItem.articulosMovimiento.filter(data =>data.id_movimiento_det !== '').length === 1) {
                        Swal.fire({
                            icon: 'error',
                            title: 'No se puede cancelar artículo, debe quedar un registro en la lista',
                            confirmButtonColor:'#B71C1C',
                            showConfirmButton: false,
                            timer: 1500
                        })
                        return
                    }
                   
                    //Pregunta si estas seguro de eliminar este artículo de la,lista
                    Swal.fire({
                        title: '¿Estas seguro de eliminar este artículo de la lista?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#3085d6',
                        cancelButtonColor: '#d33',
                        confirmButtonText: 'Sí',
                        cancelButtonText:'No'
                    }).then((result) => {
                        if (result.isConfirmed) {
                            //ruta de eliminar
                            API.put('eliminar_articulo_movimiento_salida', {
                                id_movimiento_det: articulo.id_movimiento_det,
                                fk_detalle_origen: articulo.fk_detalle_origen
                            })
                            .then(respuesta=>{
                                if (respuesta.data.ok) {
                                    this.mostrarTraspaso();
                                    this.verificarExisteCantidadStock();
                                    this.mostrarMensajeEliminarArticuloExistoso(respuesta.data.eliminarArticulo)
                                } else if (respuesta.data.ok == false) {
                                    this.mensajeErroEliminarArticulo(respuesta.data.error)
                                }
                            })
                        
                        }
                    })
                } else {
                    if (this.editedItem.articulosMovimiento.length > 1) {
                        this.editedItem.articulosMovimiento.splice(index, 1)
                        this.updateItem()
                        this.disabledConfirmar = false
                    }
                }
               
            },

            mostrarMensajeEliminarArticuloExistoso:function(eliminarArticulo){
            Swal.fire( 
                { 
                    icon:'success',
                    title:'Genial!',
                    text: eliminarArticulo,
                    showConfirmButton: false,
                    timer: 1500
                }
            )
            },

            mensajeErroEliminarArticulo: function (error) { 
                Swal.fire( 
                    { 
                    icon:'error',
                    title:error,
                    showConfirmButton: false,
                    timer: 1500
                    }
                )
            },

            updateItem() {
                this.editedItem.articulosMovimiento.forEach((data, i) => {
                    data.no_item = i + 1

                })
            },

            mostrarDepositoDestino: function(articulo) {
                if (articulo.fk_localizacion_destino !== null) {
                    API
                        .get('mostrar_deposito_movimiento_por_localizacion_destino/' + articulo.fk_localizacion_destino)
                        .then(respuesta => {
                            articulo.fk_localizacion_destino = respuesta.data.data.id_localizacion
                        })
                }

            },

            mostrarDepositoDestinoDetalle: function(articulo) {
                if (articulo.localizacion_destino_detalle !== null) {
                    API
                        .get('mostrar_deposito_movimiento_por_localizacion_destino/' + articulo.localizacion_destino_detalle)
                        .then(respuesta => {
                            articulo.deposito = respuesta.data.data.deposito
                            articulo.fk_localizacion_destino_detalle = articulo.localizacion_destino_detalle

                        })
                }
            },

            traerDepositoPrederteminado: function(articulo) {
                if (articulo.localizaciones_destino !== null) {
                    API
                        .get('mostrar_deposito_movimiento_por_localizacion_destino/' + articulo.localizacion_destino)
                        .then(respuesta => articulo.deposito = respuesta.data.data.deposito)
                }
            },

            btnSiguiente: function() {
                if (this.$refs.validarDatosGenerales.validate()) {
                    this.e6 = 2
                }
            },

            btnGuardarDetalles:function() {

            if (this.editedItem.articulosMovimiento.length == 0) {
               Swal.fire({
                icon: 'warning',
                title: 'No hay artículos a transferir',
                showConfirmButton: false,
                timer: 1500
                }) 
            } else {
               
                if (this.$refs.validarDetalle.validate()) {
                    this.loader ='btnRegistrarCargando'
                    this.editedItem.usuario = this.loginDatos.fk_usuario
                    console.log(this.editedItem);
                    const guardarDetalle = async () =>{
                        try {
                            const respuesta = await API.put('editar_detalle_movimiento', this.editedItem)
                            if (respuesta.data.ok) {
                                this.mostrarMensajeEditarDetalleExistoso(respuesta.data.aprobadoDetalle);
                                this.mostrarTraspaso();
                                this.verificarExisteCantidadStock();
                                this.disabledConfirmar = false
                            } else if (respuesta.data.ok = false) {
                                this.mensajeErrorDetalle(respuesta.data.mensajeErrorDetalle)
                            }
                        } catch (error) {
                                if (error) {
                                    Swal.fire({
                                        icon: 'error',
                                        title: 'Hubo un error',
                                        text: 'Hubo un error, consulte con el Administrador del sistema',
                                        showConfirmButton: false,
                                        timer: 1500
                                    })
                            }
                        }
                    }

                    return guardarDetalle();
            }
            
            }
                
        },

        mostrarMensajeEditarDetalleExistoso:function(aprobadoDetalle){
            Swal.fire( 
                { 
                    icon:'success',
                    title:'Genial!',
                    text: aprobadoDetalle,
                    showConfirmButton: false,
                    timer: 1500
                }
            )
        },

        mensajeErrorDetalle:function(mensajeErrorDetalle) {
            Swal.fire( 
                { 
                icon:'error',
                title:mensajeErrorDetalle,
                confirmButtonColor:'#B71C1C',
                showConfirmButton: false,
                timer: 1500
                }
            )

        },

        cancelar:function(){
            this.loader = 'btnCancelar'
            Swal.fire({
                title: '¿Estas seguro de cancelar este traspaso de entrada?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
            }).then(async (result) => {
            if (result.isConfirmed) {
                this.editedItem.usuario = this.loginDatos.fk_usuario
                try {
                    await API.put('cancelar_traspaso_entrada', this.editedItem)
                    .then(respuesta=>{
                        if (respuesta.data.ok) {
                            this.mostrarTraspasoMovimientosPendientes();
                            this.mensajeCancelarTraspasoSalida(respuesta.data.mensajeCancelado)
                            this.$router.push({path:'/listado_de_traspaso'});
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErrorCancelar(respuesta.data.errorCancelar)
                        }
                    })
                } catch (error) {
                    if (error) {
                        Swal.fire({
                        icon: 'error',
                        title: 'Hubo un error',
                        text: 'Hubo un error, consulte con el Administrador del sistema',
                        showConfirmButton: false,
                        timer: 1500
                        })
                    }
                }
            }
            })
        },

        mensajeErrorCancelar:function(errorCancelar) {
            Swal.fire( 
                { 
                icon:'error',
                title:errorCancelar,
                confirmButtonColor:'#B71C1C',
                showConfirmButton: false,
                timer: 1500
                }
            )
        },

        mensajeCancelarTraspasoSalida:function(mensajeCancelado){
             Swal.fire({
                icon: 'success',
                title: 'Genial!',
                text: mensajeCancelado,
                showConfirmButton: false,
                timer: 1500
                })
        },

        confirmar:function(){
            this.loader = 'btnConfirmar'
            Swal.fire({
                title: '¿Estas seguro de confirmar este traspaso de entrada?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText: 'No'
            }).then(async(result) => {
            if (result.isConfirmed) {
               this.editedItem.usuario = this.loginDatos.fk_usuario
                try {
                    await API.put('confirmar_traspaso_entrada', this.editedItem)
                    .then(respuesta=> {
                        if (respuesta.data.ok) {
                            this.mostrarTraspasoMovimientosPendientes();
                            this.mensajeConfirmarTraspasoEntrada(respuesta.data.confirmarSalida)
                            this.$router.push({path:'/listado_de_traspaso'});
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErrorConfirmar(respuesta.data.errorConfrimar)
                        }
                    })
                } catch (error) {
                    if (error) {
                        Swal.fire({
                        icon: 'error',
                        title: 'Hubo un error',
                        text: 'Hubo un error, consulte con el Administrador del sistema',
                        showConfirmButton: false,
                        timer: 1500
                        })
                    }
                }
            }
            })
        },

        mensajeErrorConfirmar:function(errorConfrimar) {
            Swal.fire( 
                { 
                icon:'error',
                title:errorConfrimar,
                confirmButtonColor:'#B71C1C',
                showConfirmButton: false,
                timer: 1500
                }
            )

        },


        mensajeConfirmarTraspasoEntrada:function(confirmarSalida){
             Swal.fire({
                icon: 'success',
                title: 'Genial!',
                text: confirmarSalida,
                showConfirmButton: false,
                timer: 1500
                })
        },



            mostrarMensajeRegistroExistoso: function(mensajeAprobado) {
                Swal.fire({
                    icon: 'success',
                    title: 'Genial!',
                    text: mensajeAprobado,
                    showConfirmButton: false,
                    timer: 3000
                })
            },

            mensajeErroRegistroTraspasoSalida: function(mensajeError) {
                Swal.fire({
                    icon: 'error',
                    title: mensajeError,
                    confirmButtonColor: '#B71C1C'
                })
            },

            imprimir:function(){
            this.loader = 'btnCargarImprimir'
            this.mostrarTraspaso()
            if (this.editedItem.jefe === null) {
                this.editedItem.jefe = ''
            }

            if (this.editedItem.jefe_destino === null) {
                this.editedItem.jefe_destino = ''
            }

            if (this.editedItem.uibp_origen === null) {
                this.editedItem.uibp_origen = ''
            }

            if (this.editedItem.uibp_destino === null) {
                this.editedItem.uibp_destino = ''
            }

            if (this.editedItem.direccion === null) {
                this.editedItem.direccion = ''
            }

            if (this.editedItem.direccion_destino === null) {
                this.editedItem.direccion_destino = ''
            }

            if (this.editedItem.direccion_bienes === null) {
                this.editedItem.direccion_bienes = ''
            }

            if (this.editedItem.entregado_por === null) {
                this.editedItem.entregado_por = ''
            }

            if (this.editedItem.recibido_por === null) {
                this.editedItem.recibido_por = ''
            }

            
            const documento = new jsPDF('l', 'mm','legal');

            var x = 185; var y = 10
            documento.setFontSize(9)
            documento.text(x, y , this.datosImprimir.pais, 'center')

            var ya = 15
            documento.setFontSize(9)
            documento.text(x, ya, this.datosImprimir.procuraduria, 'center')

            var sy = 20
            documento.setFontSize(9)
            documento.text(x, sy, this.datosImprimir.secretaria, 'center')

            var by = 25
            documento.setFontSize(9)
            documento.text(x, by, this.datosImprimir.departamento, 'center').setFont(undefined, 'bold');

            var cy = 35
            documento.setFontSize(15)
            documento.text(x, cy, this.datosImprimir.remesas, 'center').setFont(undefined, 'normal');

            documento.setFontSize(9)
            documento.text(x = 20, y = 45, this.datosImprimir.fecha, 'left').setFont(undefined, 'bold');

            //linea del parametro dia
            var lnxa = 30; //linea x 
            var lnyb = 47; // linea y izquierda
            var lnyy = 47; // linea y derecha
            var anchoS = 55; //ancho
            documento.line(lnxa , lnyb, anchoS, lnyy)
            documento.setLineWidth(0.1);

            var dy = 45
            var dx = 40
            documento.setFontSize(9)
            documento.text(dx, dy, this.fecha_documento, 'center')

            var fx = 177
            var fy = 44
            documento.setFontSize(9)
            documento.text(fx, fy, this.datosImprimir.temporal, 'center')

            var hx = 177
            var hy = 49
            documento.setFontSize(9)
            documento.text(hx, hy, this.datosImprimir.definitivo, 'center').setFont(undefined, 'bold');

            //rectangulo de temporal
            documento.rect(187, 40, 22, 10);
            

              //linea recta del rectangulo
            var lnxd = 187; //linea x
            var lnizd = 45; // linea y izquierda
            var lndrd = 45; // linea y derecha
            var anchod = 209; //ancho
            documento.line(lnxd, lnizd, anchod, lndrd)
            documento.setLineWidth(0.1)

            var ix = 197
            var iy = 49
            documento.setFontSize(8)
            documento.text(ix, iy, this.datosImprimir.equis, 'center').setFont(undefined, 'normal');

            var ix = 297
            var iy = 45
            documento.setFontSize(9)
            documento.text(ix, iy, this.datosImprimir.numero, 'center').setFont(undefined, 'bold');

             //linea recta del numero de traspaso
            var lnxe = 340; //linea x
            var lnize = 47; // linea y izquierda
            var lndre = 47; // linea y derecha
            var anchoe = 303; //ancho
            documento.line(lnxe, lnize, anchoe, lndre)
            documento.setLineWidth(0.1)

            //numero de traspaso
            var jx = 315
            var jy = 46
            documento.setFontSize(9)
            documento.text(jx, jy, this.editedItem.no_movimiento, 'center').setFont(undefined, 'bold');

            //rectangulo del estado a transfeir
            documento.rect(14, 55, 173, 7);
           

            var kx = 70
            var ky = 59
            documento.setFontSize(10)
            documento.text(kx, ky, this.datosImprimir.transferir, 'center').setFont(undefined, 'bold');

             //rectangulo del estado a destino
            documento.rect(187, 55, 154, 7);

            var lx = 220
            var ly = 59
            documento.setFontSize(10)
            documento.text(lx, ly, this.datosImprimir.destino, 'center').setFont(undefined, 'normal');

            var mx = 38
            var my = 68
            documento.setFontSize(8)
            documento.text(mx, my, this.datosImprimir.sede, 'center').setFont(undefined, 'bold');

            var vx = 110
            var vy = 69
            documento.setFontSize(7)
            documento.text(vx, vy, this.editedItem.direccion_destino, 'center').setFont(undefined, 'normal');

             //linea recta de sede
            var lnxg = 70; //linea x
            var lnizg = 70; // linea y izquierda
            var lndrg = 70; // linea y derecha
            var anchog = 170; //ancho
            documento.line(lnxg, lnizg, anchog, lndrg)
            documento.setLineWidth(0.1)

            var nx = 36
            var ny = 75
            documento.setFontSize(8)
            documento.text(nx, ny, this.datosImprimir.unidad, 'center').setFont(undefined, 'bold');

            //var tx = 150
            var ty = 75
            var lMargin  = 103; // Margin inzquierdo
            var rMargin  = 103; //Margin dereho
            var pdMargin = 301; // Ancho oj A4
            var despacho = this.editedItem.despacho_origen
            documento.setFontSize(7)
            var lines = documento.splitTextToSize(despacho,(pdMargin-lMargin-rMargin));
            documento.text(lMargin, ty, lines, 'center').setFont(undefined, 'normal');


              //linea recta de bienes de origen
            var lnxg = 80; //linea x
            var lnizg = 92; // linea y izquierda
            var lndrg = 92; // linea y derecha
            var anchog = 170; //ancho
            documento.line(lnxg, lnizg, anchog, lndrg)
            documento.setLineWidth(0.1)

            var px = 47
            var py = 83
            documento.setFontSize(8)
            documento.text(px, py, this.datosImprimir.encargado, 'center').setFont(undefined, 'bold');

            //jefe de origen
            var px = 102
            var py = 84
            documento.setFontSize(8)
            documento.text(px, py, this.editedItem.jefe_destino, 'center').setFont(undefined, 'normal');

            

             //linea recta de encargado
            var lnxr = 80; //linea x
            var lnizr = 85; // linea y izquierda
            var lndr = 85; // linea y derecha
            var anchor = 170; //ancho
            documento.line(lnxr, lnizr, anchor, lndr)
            documento.setLineWidth(0.1)

            var zx = 45
            var zy = 90
            documento.setFontSize(8)
            documento.text(zx, zy, this.datosImprimir.funcionario, 'center').setFont(undefined, 'bold');

            var ux = 103
            var uy = 91
            documento.setFontSize(8)
            documento.text(ux, uy, this.editedItem.uibp_origen, 'center').setFont(undefined, 'normal');


            //sede de destino
            var rx = 211
            var ry = 68
            documento.setFontSize(8)
            documento.text(rx, ry, this.datosImprimir.sede, 'center').setFont(undefined, 'bold');

             //linea recta de sede de destino
            var lnxr = 235; //linea x
            var lnizr = 70; // linea y izquierda
            var lndr = 70; // linea y derecha
            var anchor = 325; //ancho
            documento.line(lnxr, lnizr, anchor, lndr)
            documento.setLineWidth(0.1)


            var xx = 280
            var xy = 69
            documento.setFontSize(8)
            documento.text(xx, xy, this.editedItem.direccion, 'center').setFont(undefined, 'normal');

             //unidad de destino
            var rx = 211
            var ry = 75
            documento.setFontSize(8)
            documento.text(rx, ry, this.datosImprimir.unidad, 'center').setFont(undefined, 'bold');

             //var tx = 150
            var ty = 75
            var lMargin  = 264; // Margin inzquierdo
            var rMargin  = 264; //Margin dereho
            var pdMargin = 592; // Ancho oj A4
            var despacho = this.editedItem.despacho_destino
            documento.setFontSize(7)
            var lines = documento.splitTextToSize(despacho,(pdMargin-lMargin-rMargin));
            documento.text(lMargin, ty, lines, 'center').setFont(undefined, 'normal');


            //Encargado de destino
            var px = 221
            var py = 83
            documento.setFontSize(8)
            documento.text(px, py, this.datosImprimir.encargado, 'center').setFont(undefined, 'bold');

            //jefe de destino
            var px = 279
            var py = 84
            documento.setFontSize(8)
            documento.text(px, py, this.editedItem.jefe, 'center').setFont(undefined, 'normal');

              //linea recta de encargado de destino
            var lnxr = 255; //linea x
            var lnizr = 85; // linea y izquierda
            var lndr = 85; // linea y derecha
            var anchor = 325; //ancho
            documento.line(lnxr, lnizr, anchor, lndr)
            documento.setLineWidth(0.1)

            //funcionario de bienes de destino
            var zx = 219
            var zy = 91
            documento.setFontSize(8)
            documento.text(zx, zy, this.datosImprimir.funcionario, 'center').setFont(undefined, 'bold');

            var zx = 275
            var zy = 92
            documento.setFontSize(8)
            documento.text(zx, zy, this.editedItem.uibp_destino, 'center').setFont(undefined, 'bold');

            //linea recta  de destino uip
            var lnxr = 255; //linea x
            var lnizr = 93; // linea y izquierda
            var lndr = 93; // linea y derecha
            var anchor = 325; //ancho
            documento.line(lnxr, lnizr, anchor, lndr)
            documento.setLineWidth(0.1)

            documento.setLineWidth(0.1);
            documento.line(187, 100, 187, 55); // Linea vertical central

            documento.setLineWidth(0.1);
            documento.line(14, 100, 14, 55); // Linea vertical primera

            documento.setLineWidth(0.1);
            documento.line(341, 100, 341, 55); // Linea vertical segunda

            let datosPDF   = []
            let arrayDatos = []
    
            for ( let i = 0; i < this.editedItem.articulosMovimiento.length; i++) {
               
                arrayDatos[1] = this.editedItem.articulosMovimiento[i].numero_activo
                arrayDatos[2] = this.editedItem.articulosMovimiento[i].marca
                arrayDatos[3] = this.editedItem.articulosMovimiento[i].modelo
                arrayDatos[4] = this.editedItem.articulosMovimiento[i].numero_serie
                arrayDatos[5] = this.editedItem.articulosMovimiento[i].descripcion
                arrayDatos[6] = this.editedItem.articulosMovimiento[i].observaciones
               
                datosPDF.push(arrayDatos)
                arrayDatos = []
            }

             var ladoy = 99 + 1
            autoTable(documento,{
                styles: {overflow: 'linebreak', fontSize: 7},
                startY: ladoy,
                theme: 'grid',
                tableWidth: 'auto',
                headStyles :{fillColor : [33, 47, 60]},
                head: [['Código Financiero','Núm. Marbete', 'Marca', 'Modelo', 'Serie', 'Descripción', 'Observaciones']],
                body: datosPDF
            })

            //console.log(documento.lastAutoTable.finalY);

           //linea de entrega el bien
           var ayx = documento.lastAutoTable.finalY + 10
            documento.setDrawColor(0, 0, 0);
            documento.line(14, ayx, 60, ayx).setFont(undefined, 'normal');
            documento.setLineWidth(0.1)

            var zx = 37
            var ayxd = documento.lastAutoTable.finalY + 20
            documento.setFontSize(8)
            documento.text(zx, ayxd, this.datosImprimir.entrega_bien, 'center').setFont(undefined, 'bold');

            var x = 37
            var ayxr = documento.lastAutoTable.finalY + 15
            documento.setFontSize(8)
            documento.text(x,ayxr, this.editedItem.entregado_por, 'center').setFont(undefined, 'normal');

            //linea de entrega del despacho
            //linea del parametro año
            var lnxc = 65; //linea x
            var ayr = documento.lastAutoTable.finalY + 10
            var anchoc = 155; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxc, ayr, anchoc, ayr)
            documento.setLineWidth(0.1)

             //despacho entregado de origen
            var ayp = documento.lastAutoTable.finalY + 20
            var lMarginy  = 105; // Margin inzquierdo
            var rMarginy  = 105; //Margin dereho
            var pdMarginy = 295; // Ancho oj A4
            var despacho = this.editedItem.despacho_origen
            documento.setFontSize(7)
            var lines = documento.splitTextToSize(despacho,(pdMarginy-lMarginy-rMarginy));
            documento.text(lMarginy, ayp, lines, 'center').setFont(undefined, 'bold');

            var zx = 100
            var zyp = documento.lastAutoTable.finalY + 15
            documento.setFontSize(8)
            documento.text(zx, zyp, this.editedItem.jefe, 'center').setFont(undefined, 'normal');

            //linea de entrega de fecha
            //linea del parametro año
            var lnxcd = 165; //linea x
            var zyk = documento.lastAutoTable.finalY + 10
            var anchocd = 187; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, zyk, anchocd, zyk)
            documento.setLineWidth(0.1)

            var zx = 175
            var zyg = documento.lastAutoTable.finalY + 15
            documento.setFontSize(8)
            documento.text(zx, zyg, this.datosImprimir.fecha_imprimir, 'center').setFont(undefined, 'bold');

            var zx = 175
            var zyb = documento.lastAutoTable.finalY + 8
            documento.setFontSize(8)
            documento.text(zx, zyb, this.fecha_impresion, 'center').setFont(undefined, 'normal');

            //linea de recibe el bien
            //linea del parametro año
            var lnxcd = 200; //linea x
            var zyw = documento.lastAutoTable.finalY + 10
            var anchocd = 240; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, zyw, anchocd, zyw)
            documento.setLineWidth(0.1)

            var zx = 220
            var rr = documento.lastAutoTable.finalY + 20
            documento.setFontSize(8)
            documento.text(zx, rr, this.datosImprimir.recibe_bien, 'center').setFont(undefined, 'bold');

            //recibido por
            var zx = 220
            var rr = documento.lastAutoTable.finalY + 15
            documento.setFontSize(8)
            documento.text(zx, rr, this.editedItem.recibido_por, 'center').setFont(undefined, 'normal');

             //linea de recibe el destino de despacho
            //linea del parametro año
            var lnxcd = 245; //linea x
            var pp = documento.lastAutoTable.finalY + 10
            var anchocd = 315; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, pp, anchocd, pp)
            documento.setLineWidth(0.1)

            //var tx = 150
            var aa = documento.lastAutoTable.finalY + 20
            var lMargin  = 275; // Margin inzquierdo
            var rMargin  = 275; //Margin dereho
            var pdMargin = 599; // Ancho oj A4
            var despacho = this.editedItem.despacho_destino
            documento.setFontSize(7)
            var lines = documento.splitTextToSize(despacho,(pdMargin-lMargin-rMargin));
            documento.text(lMargin, aa, lines, 'center').setFont(undefined, 'bold');

            var zx = 273
            var ww = documento.lastAutoTable.finalY + 15
            documento.setFontSize(8)
            documento.text(zx, ww, this.editedItem.jefe_destino, 'center').setFont(undefined, 'normal');


               //linea de recibe de fecha
            var lnxcd = 320; //linea x
            var bb = documento.lastAutoTable.finalY + 10
            var anchocd = 342; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, bb, anchocd, bb)
            documento.setLineWidth(0.1)

            var zx = 333
            var cc = documento.lastAutoTable.finalY + 15
            documento.setFontSize(8)
            documento.text(zx, cc, this.datosImprimir.fecha_imprimir, 'center').setFont(undefined, 'bold');

            //fecha de impresion recibe
            var zx = 330
            var ff = documento.lastAutoTable.finalY + 8
            documento.setFontSize(8)
            documento.text(zx, ff, this.fecha_impresion, 'center').setFont(undefined, 'normal');

            var zx = 38
            var gg = documento.lastAutoTable.finalY + 37
            documento.setFontSize(8)
            documento.text(zx, gg, this.datosImprimir.uibp, 'center').setFont(undefined, 'bold');

            var zx = 38
            var jj = documento.lastAutoTable.finalY + 33
            documento.setFontSize(8)
            documento.text(zx, jj, this.editedItem.uibp_origen, 'center').setFont(undefined, 'normal');

             //linea de origen de uip origen
            var lnxcd = 14; //linea x
            var kk = documento.lastAutoTable.finalY + 29
            var anchocd = 70; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, kk, anchocd, kk)
            documento.setLineWidth(0.1)

            //linea de fecha de uip origen
            var lnxcd = 165; //linea x
            var hh = documento.lastAutoTable.finalY + 29
            var anchocd = 187; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, hh, anchocd, hh)
            documento.setLineWidth(0.1)

            var zx = 175
            var mm = documento.lastAutoTable.finalY + 33
            documento.setFontSize(8)
            documento.text(zx, mm, this.datosImprimir.fecha_imprimir, 'center').setFont(undefined, 'bold');

            
            var zx = 220
            var vv = documento.lastAutoTable.finalY + 33
            documento.setFontSize(8)
            documento.text(zx, vv, this.editedItem.uibp_destino, 'center').setFont(undefined, 'normal');

             //linea de origen de uip destino
            var lnxcd = 200; //linea x
            var dd = documento.lastAutoTable.finalY + 29
            var anchocd = 255; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, dd, anchocd, dd)
            documento.setLineWidth(0.1)

            var zx = 223
            var vv = documento.lastAutoTable.finalY + 38
            documento.setFontSize(8)
            documento.text(zx, vv, this.datosImprimir.uibp, 'center').setFont(undefined, 'normal');

             //linea de fecha de uip destino
            var lnxcd = 320; //linea x
            var tt = documento.lastAutoTable.finalY + 29
            var anchocd = 342; //ancho
            documento.setDrawColor(0, 0, 0);
            documento.line(lnxcd, tt, anchocd, tt)
            documento.setLineWidth(0.1)

            var zx = 333
            var op = documento.lastAutoTable.finalY + 33
            documento.setFontSize(8)
            documento.text(zx, op, this.datosImprimir.fecha_imprimir, 'center').setFont(undefined, 'normal');

            var zx = 115
            var cv = documento.lastAutoTable.finalY + 43
            documento.setFontSize(7)
            documento.text(zx, cv, this.datosImprimir.requisito, 'center').setFont(undefined, 'normal');

            var zx = 223
            var gb = documento.lastAutoTable.finalY + 43
            documento.setFontSize(7)
            documento.text(zx, gb, this.lugar_bienes, 'center').setFont(undefined, 'normal');
            documento.save("Salida_" + this.editedItem.no_movimiento)
            
        }
        },
    };
</script>

<style>
    .my-input input {
        text-transform: uppercase;
    }
    
    #cabeceraTituloMovimiento {
        padding: 13px;
        border-left: 15px solid#1F618D;
    }
    
    #tituloMovimiento {
        color: #1A5276;
        font-family: "Trebuchet MS", Helvetica, sans-serif;
        font-size: 15px;
    }
    
    #datosMovimiento {
        color: #1A5276;
        font-family: "Trebuchet MS", Helvetica, sans-serif;
        font-size: 15px;
    }
    
    #cabeceraDetalle {
        color: #1A5276;
        font-family: "Trebuchet MS", Helvetica, sans-serif;
        font-size: 15px;
    }
    
    #campoObligarorio {
        font-family: "Trebuchet MS", Helvetica, sans-serif;
        font-size: 15px;
        color: black;
    }
</style>