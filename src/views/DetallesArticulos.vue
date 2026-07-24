<template>
  <v-app style="background:#D5DBDB;">
    <v-container>
        <v-card class="elevation-0 mt-5">
            <v-toolbar  class="elevation-0" id="cabeceraTitulo">
               <div>
                    <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
               </div>
            </v-toolbar>
             <v-divider></v-divider>
               
             <v-card-text>
    
                 <h3 id="datosArticulo">Código: {{editedItem.codigo}}</h3>
                 <h3 id="datosArticulo">Artículo: {{editedItem.articulo}}</h3>
                 <h3 id="datosArticulo">Marca: {{editedItem.nombre_marca}}</h3>
                 <h3 id="datosArticulo">Modelo: {{editedItem.nombre_modelo}}</h3>
                 <h3 id="datosArticulo">Despacho: {{editedItem.despacho}}</h3>
                 <h3 id="datosArticulo">Deposito: {{editedItem.deposito}}</h3>
                 <h3 id="datosArticulo">Localización: {{editedItem.localizacion}}</h3>
                 <h3 id="datosArticulo">Stock: {{editedItem.cantidad_stock}}</h3>
                 <h3 id="datosArticulo">Requiere activo: {{editedItem.requiere_activo}}</h3>
                   
                   
                    <v-col
                        cols="3"
                        sm="6"
                    >
                    <v-text-field
                        v-model="search"
                        label="Busqueda"
                        single-line
                        outlined
                        dense
                        hide-details
                        class="caption mt-3"
                        color="#1A5276"  
                        clearable
                        placeholder="Busqueda"
                        prepend-inner-icon="search"
                    >
                    </v-text-field>
                    </v-col>
           
                    <v-data-table 
                        :headers="headers"
                        :items="editedItem.detalleArticulo"
                        class="elevation-0 mt-5"
                        width="100%"
                        :loading="cargarDatos"
                        :items-per-page="10"
                        loading-text="Cargando datos por favor espere..."
                        :search="search"
                        no-data-text="No se encontro ningún resultado para mostrar"
                        :footer-props="{itemsPerPageText: 'Detalle de artículo por páginas'}"
                        no-results-text="No se econtro ningun resultado"
                    >
                        <template v-slot:[`item.actions`]="{ item }">
                        <!--     <v-tooltip top>
                                <template v-slot:activator={on,attrs}>
                                    <v-icon
                                        md
                                        class="mr-2"
                                        v-on="on"
                                        v-bind="attrs"
                                        @click="verDetalle(item)"
                                    >
                                        visibility
                                    </v-icon>
                                <v-overlay :value="overlay"  :opacity="opacity">
                                    <v-progress-circular
                                        indeterminate
                                        size="170"
                                        color="#1E3FC6"
                                        dark
                                    ><h3>Por favor espere...</h3>
                                    </v-progress-circular>
                                </v-overlay>
                                </template>
                                <span>Ver detalle de artículo</span>
                            </v-tooltip> -->

                            <v-tooltip top v-if="item.id_detalle_articulo != item.fk_detalle_origen">
                                <template v-slot:activator={on,attrs}>
                                    <v-icon
                                        md
                                        class="mx-3"
                                        v-on="on"
                                        v-bind="attrs"
                                        @click="editarDetalle(item)"
                                    >
                                        create
                                    </v-icon>
                                <v-overlay :value="overlay"  :opacity="opacity">
                                    <v-progress-circular
                                        indeterminate
                                        size="200"
                                        color="#1A5276"
                                        dark
                                        width="15"
                                    >
                                    </v-progress-circular>
                                </v-overlay>
                                </template>
                                <span>Editar detalle de artículo</span>
                            </v-tooltip>
                        
                        </template>

                        <template  v-if="!cargarDatos" v-slot:[`item.estatus`]="{ item }">
                            <v-tooltip top>
                            <template v-slot:activator="{on, attrs}">
                                <v-chip
                                :color="getColor(item.estatus)"
                                dark
                                v-on="on"
                                v-bind="attrs"
                                >
                                {{ item.estatus }}
                                </v-chip>
                                
                            </template>
                            <span v-if="item.estatus == 'A'">Activo</span>
                            <span v-else-if="item.estatus == 'I'">Inactivo</span>
                            </v-tooltip>
                        </template>
                    </v-data-table>
                 <!--    <v-dialog 
                        v-model="dialog"
                        max-width="800px"
                        transition="fab-transition"
                    >
                        <v-card>
                            <v-toolbar flat height="100px" class="elevation-1">
                                <v-tooltip top>
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn 
                                            text
                                            v-on="on"
                                            v-bind="attrs"
                                            @click="salirModal()"
                                        >
                                            <v-icon class="red--text">close</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>Salir</span>
                                </v-tooltip>

                                <v-tooltip top>
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn 
                                            text
                                            v-on="on"
                                            v-bind="attrs"
                                            @click="generarPDF()"
                                        >
                                            <v-icon class="red--text" size="50">picture_as_pdf</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>Generar PDF</span>
                                </v-tooltip>
                            
                                <v-toolbar-title class="mx-auto">
                                    <h3 class="text-h6">INFORMACIÓN DEL DETALLE DEL ARTÍCULO</h3>
                                </v-toolbar-title>
                            </v-toolbar>
                            <v-card-text>
                            <v-container>
                                <v-form>
                                        <div id="app">
                                            <h3 class="mx-12">Código de barra</h3>
                                            <barcode 
                                                v-model="editedItem.codigo_barra"
                                            >
                                            </barcode>
                                        </div>
                                    <v-row>
                                        
                                        
                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="4"
                                        >
                                            <v-text-field
                                            v-model="editedItem.codigo"
                                            label="Código de artículo"
                                            color="blue darken-4"
                                            class="caption mt-5 my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                        >
                                        </v-text-field>
                                        </v-col>
                                    

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="8"
                                        >
                                            <v-text-field
                                            v-model="editedItem.articulo"
                                            label="Artículo"
                                            color="blue darken-4"
                                            class="caption mt-5 my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.numero_activo"
                                            label="Número activo"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.nombre_marca"
                                            label="Marca"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="6"
                                        >
                                            <v-text-field
                                            v-model="editedItem.nombre_modelo"
                                            label="Modelo"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.cantidad_stock"
                                            label="Cantidad en stock"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.cantidad_minima"
                                            label="Cantidad mínima"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.cantidad_almacen"
                                            label="Cantidad en almacen"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        
                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.ultimo_precio"
                                            label="Utlimo precio"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                            prefix="$"
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.precio_promedio"
                                            label="Precio promedio"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                            prefix="$"
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.color"
                                            label="Color"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="editedItem.garantia"
                                            label="Garantía"
                                            color="blue darken-4"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            readonly
                                            dense
                                            suffix="Año/s"
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="12"
                                        >
                                            <v-textarea
                                                v-model="editedItem.descripcion"
                                                no-resize
                                                rows="2"
                                                label="Descripción"
                                                color="blue darken-4"
                                                class="caption my-input"   
                                                autocomplete="off" 
                                                type="text"
                                                readonly
                                                dense
                                        >
                                        </v-textarea>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-container>
                            </v-card-text>
                        </v-card>
                    </v-dialog> -->

                    <v-dialog 
                        v-model="dialogEditar"
                        max-width="1200px"
                        transition="fab-transition"
                        persistent
                    >
                        <v-card>
                            <v-card-text>
                                <v-btn 
                                    text
                                    color="red"
                                    @click="salirModalEditar()"
                                >
                                salir
                                </v-btn>
                                <v-divider></v-divider>
                                <div class="text-center">
                                      <h3 id="cabeceraModalArticulos">FORMULARIO DE EDITAR DETALLE DE ARTÍCULO</h3>
                                </div>
                                <v-divider></v-divider>

                                <v-form ref="validacion" class="mt-3">
                                    <div>
                                        <h3 id="datosArticulo">Código: {{editedItem.codigo}}</h3>
                                    </div>

                                    <div>
                                        <h3 id="datosArticulo">Artículo: {{editedItem.articulo}}</h3>
                                    </div>

                                    <div>
                                        <h3 id="datosArticulo">Marca: {{editedItem.nombre_marca}}</h3>
                                    </div>

                                    <div>
                                        <h3 id="datosArticulo">Modelo: {{editedItem.nombre_modelo}}</h3>
                                    </div>
                                    <v-alert
                                        dense
                                        text
                                        type="error"
                                        class="mt-3"
                                        v-if="mensajeErrorExisteActivo"
                                    >
                                        El número de activo <strong>{{editedItem.numero_activo}}</strong> ya existe 
                                    </v-alert>

                                    <v-alert
                                        dense
                                        text
                                        type="error"
                                        class="mt-3"
                                        v-if="mensajeErrorExisteSerie"
                                    >
                                        El número de serie <strong>{{editedItem.numero_serie}}</strong> ya existe 
                                    </v-alert>

                                    <v-row class="mt-3">                              
                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="datosDetalle.numero_activo"
                                            label="Número activo"
                                            color="#1A5276"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            dense
                                            :disabled="editedItem.requiere_activo == 'NO'"
                                            :rules="datosDetalle.requiere_activo == 'SI' ? $rules.required : []"
                                            @input="verificarActivoExiste(datosDetalle.numero_activo)"
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="datosDetalle.numero_serie"
                                            label="Número de serie"
                                            color="#1A5276"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            dense
                                            @input="verificarNumeroSerie(datosDetalle.numero_serie)"
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-text-field
                                            v-model="datosDetalle.codigo_barra"
                                            label="Código de barra"
                                            color="#1A5276"
                                            class="caption my-input"   
                                            autocomplete="off" 
                                            type="text"
                                            dense
                                        >
                                        </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
                                        >
                                            <v-autocomplete
                                                v-model="datosDetalle.fk_color"
                                                :items="colores"
                                                item-text="descripcion"
                                                item-value="id_color"
                                                label="Color"
                                                color="#1A5276"
                                                class="caption my-input"   
                                                autocomplete="off" 
                                                type="text"
                                                dense
                                                no-data-text="No hay datos disponibles"
                                        >
                                            </v-autocomplete>
                                        </v-col>


                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="12"
                                        >
                                            <v-textarea
                                                v-model="datosDetalle.descripcion"
                                                no-resize
                                                rows="2"
                                                label="Descripción"
                                                color="#1A5276"
                                                class="caption my-input"   
                                                autocomplete="off" 
                                                type="text"
                                                dense
                                                counter="1000"
                                                maxlength="1000"
                                                :rules="datosDetalle.requiere_activo == 'NO' ? $rules.required : []"
                                                hint="La descripción solo puede ser menos de 1000 caracteres."
                                        >
                                        </v-textarea>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-card-text>
                          

                            <v-card-actions>
                                <v-spacer></v-spacer>
                                
                                <v-btn 
                                    color="#1A5276"
                                    id="btnAccion"
                                    class="elevation-0"
                                    :disabled="btnDisabledGuardar"
                                    :loading="btnCargar"
                                    @click="guardarRegistro()"
                                >
                                    guardar
                                </v-btn>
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
import 'sweetalert2/dist/sweetalert2.min.css';
import API from '@/api'
import VueBarcode from 'vue-barcode'
import mpImg from '@/assets/logoMP.js';
import autoTable from 'jspdf-autotable'
import logoSPA from '@/assets/logoSPA.js';
import "jspdf-barcode";
import {mapState} from 'vuex'
import { jsPDF } from "jspdf";
export default {
     components: {
    'barcode': VueBarcode
  },
    data() { 
        return { 
            editedTitulo:1,
            editedIntex:-1,
            mensajeErrorExisteActivo:false,
            mensajeErrorExisteSerie:false,
            opacity:0,
            search:'',
            btnCargar:false,
            loader:null,
            btnDisabledGuardar:false,
            barcodeValue: 'w',
            cargarDatos:true,
            dialog:false,
            dialogEditar:false,
            overlay:false,
            activo_actual:'',
            editedItem:{
                codigo:'',
                articulo:'',
                nombre_marca:'',
                fk_color:'',
                nombre_modelo:'',
                deposito:'',
                localización:'',
                cantidad_stock:'',
                despacho:'',
                codigo_despacho:'',
                detalleArticulo:[]
            },

            datosDetalle:{
                id_detalle_articulo:'',
                fk_ubicacion:'',
                numero_activo:'',
                numero_serie:'',
                fk_color:'',
                codigo_barra:'',
                descripcion:'',
                usuario_modifica:'',
                requiere_activo:''
            },

            datosPDF:{ 
                informacion:'PROCURADURÍA GENERAL DE LA NACIÓN',
                sede:'SEDE PROCURADURÍA GENERAL DE LA NACIÓN',
                pais:'Panamá, República de Panamá',
                tituloCodigoBarra:'Código de Barra',
                tituloColorUnidades:'Unidades/Color',
                tituloCódigo:'Código de Artículo:',
                titulo:'DETALLE DE ARTÍCULO',
                descripcion:'Descripción:',
                color:'Color:',
                stock:'Stock:',
                almacen:'Cant. Almacen:'
            },
            headers: 
            [

                { text: 'Número activo', value: 'numero_activo',  class:'blue-grey lighten-4'},
                { text: 'Código de barra', value: 'codigo_barra',  class:'blue-grey lighten-4', filterable:false},
                { text: 'Color', value: 'color',  class:'blue-grey lighten-4', filterable:false},
                { text: 'Número de serie', value: 'numero_serie',  class:'blue-grey lighten-4'},
                { text: 'Estado', value: 'estatus',  class:'blue-grey lighten-4', filterable:false},
                { text: 'Descripción', value: 'descripcion',  class:'blue-grey lighten-4', filterable:false},
                { text: 'Acciones', value: 'actions', sortable: false, class:'blue-grey lighten-4'},
            ],
      
            colores:[]
          
        }
    },

    computed: {
        ...mapState(['detallesArticulos']),
        ...mapState(['verDetalleArticulo']),
        ...mapState(['loginDatos']),
        formTitulo () { 
            return this.editedTitulo === 1 ? 'Detalles del artículo ' : ''
        },

        spanCrearDetalles () { 
            return this.editedTitulo === 1 ? 'Crear Detalles' : ''
        }


    },


    mounted() {
       this.mostrarDetalleArticulo();
       this.mostrarColores()
    },

    watch: {
        overlay (val) {
        val && setTimeout(() => {
            this.overlay = false
        }, 3000)
        },

        loader () {
            const l = this.loader
            this[l] = !this[l]

            setTimeout(() => (this[l] = false), 3000)

            this.loader = null
        },
    },

    methods: {

       mostrarDetalleArticulo: function () { 
           this.cargarDatos = true
           const detalleArticulo = localStorage.getItem('id_ubicacion');
           if (!detalleArticulo) {
               this.$router.push({path:'/ubicaciones_de_articulos'}) 
           }

           API 
           .get('mostrar_detalle_articulo_por_ubicacion/' + detalleArticulo)
           .then(respuesta=>{
                let {data} = respuesta.data
                this.editedItem = data
                this.cargarDatos = false
           })
       },

       getColor:function(estatus) {
           if(estatus == 'A') return 'green'
           else if(estatus == 'I') return 'red'
           else return 'black'
       },

       editarDetalle:function(item){
           this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.datosDetalle.id_detalle_articulo = item.id_detalle_articulo
                this.datosDetalle.fk_ubicacion        = item.fk_ubicacion
                this.datosDetalle.numero_activo       = item.numero_activo
                this.datosDetalle.codigo_barra        = item.codigo_barra
                this.datosDetalle.numero_serie        = item.numero_serie
                this.datosDetalle.fk_color            = item.fk_color
                this.datosDetalle.usuario_modifica    = this.loginDatos.fk_usuario
                this.datosDetalle.requiere_activo     = this.editedItem.requiere_activo
                this.datosDetalle.descripcion         = item.descripcion
                this.dialogEditar = true
            }, 3000)
       },

       guardarRegistro: function() { 
          if (this.$refs.validacion.validate()) {
              this.loader = 'btnCargar'
              API 
              .put('editar_detalle_de_articulo', this.datosDetalle)
              .then(respuesta=>{ 
                  if (respuesta.data.ok) {
                      this.mensajeEditarDetalleArticulo(respuesta.data.modificado)
                      this.mostrarDetalleArticulo()
                      this.dialogEditar = false
                  }
              })
          }
       },

       mensajeEditarDetalleArticulo: function (modificado) { 
            Swal.fire( 
                { 
                icon:'success',
                title:'Genial!',
                text: modificado,
                showConfirmButton:false,
                timer:2000
                }
            )
        },

       mostrarColores: function () { 
            API 
            .get('colores')
            .then(respuesta=>this.colores = respuesta.data.data);
        },


       salirModalEditar:function () { 
            this.dialogEditar = false;
            this.mensajeErrorExisteActivo = false
            this.mensajeErrorExisteSerie = false
            this.btnDisabledGuardar = false
       },

      
       verificarActivoExiste: function () { 

           if (this.datosDetalle.numero_serie == '') {
               this.mensajeErrorExisteActivo = false
           } else {
            API
            .post('verificar_si_existe_activo_registrado', {
                numero_activo: this.datosDetalle.numero_activo.toUpperCase(),
                id_detalle_articulo: this.datosDetalle.id_detalle_articulo
            })
            .then(res =>{
                let respuesta = res.data.data
                if (respuesta) {
                    this.mensajeErrorExisteActivo = true
                    this.btnDisabledGuardar = true 
                } else {
                    this.mensajeErrorExisteActivo = false
                    this.btnDisabledGuardar = false
                }
            })
           }

       },


       verificarNumeroSerie:function(){
           if (this.datosDetalle.numero_serie == '') {
              this.mensajeErrorExisteSerie = false
           } else {
            API
            .post('verificar_si_existe_serie_registrado', {
                numero_serie: this.datosDetalle.numero_serie.toUpperCase(),
                id_detalle_articulo: this.datosDetalle.id_detalle_articulo
            })
            .then(res => {
                let respuesta = res.data.data
                if (respuesta) {
                    this.mensajeErrorExisteSerie = true
                    this.btnDisabledGuardar = true
                } else {
                    this.mensajeErrorExisteSerie = false
                    this.btnDisabledGuardar = false
                }
            })
           }
          
       },

       generarPDF: function () { 

           if (this.editedItem.descripcion == null) {
               this.editedItem.descripcion = ''
           }

           if (this.editedItem.codigo_barra == null) {
               this.editedItem.codigo_barra = ''
           }
           
        const doc = new jsPDF();
        doc.addImage(mpImg, "PNG", 80, 20, 25, 25);
        doc.addImage(logoSPA, "PNG", 105, 20, 25, 25);

        doc.setFontSize(10);
        doc.text(100, 58, this.datosPDF.sede, 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(100, 53, this.datosPDF.informacion, 'center').setFont(undefined, 'normal')

        doc.setFontSize(9);
        doc.text(100, 62, this.datosPDF.pais, 'center').setFont(undefined, 'normal')

        doc.setFontSize(12);
        doc.text(100, 75, this.datosPDF.titulo , 'center').setFont(undefined, 'bold')
        

            
        doc.setFontSize(14);
        doc.text(50, 152, this.editedItem.codigo_barra , 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(50, 125, this.datosPDF.tituloCodigoBarra , 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(36, 85, this.datosPDF.tituloCódigo , 'center').setFont(undefined, 'normal')

        doc.setFontSize(12);
        doc.text(65, 85, this.editedItem.codigo , 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(30, 93, this.datosPDF.descripcion , 'center').setFont(undefined, 'normal')

        doc.setLineWidth(0.1);

        doc.setFontSize(12);
        doc.text(140, 125, this.datosPDF.tituloColorUnidades , 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(130, 155, this.datosPDF.color , 'center').setFont(undefined, 'normal')
        doc.text(150, 155, this.editedItem.color , 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(130, 135, this.datosPDF.stock , 'center').setFont(undefined, 'normal')
        doc.text(145, 135, this.editedItem.cantidad_stock , 'center').setFont(undefined, 'bold')

        doc.setFontSize(12);
        doc.text(139, 145, this.datosPDF.almacen , 'center').setFont(undefined, 'normal')
        doc.text(160, 145, this.editedItem.cantidad_almacen , 'center').setFont(undefined, 'bold')


        // Linea horizonal del detalle de articulo
        doc.line(14, 76, 195, 76).setFont(undefined, 'bold');
        doc.setLineWidth(0.1);
        doc.line(14, 65, 195, 65).setFont(undefined, 'bold');
        doc.setLineWidth(0.1);

        doc.line(14, 120, 195, 120).setFont(undefined, 'bold');
        doc.setLineWidth(0.1);

        doc.line(14, 127, 195, 127).setFont(undefined, 'bold');
        doc.setLineWidth(0.1);

        //Lineas verticales
        doc.setLineWidth(0.1);
        doc.line(195, 168, 195, 65);
        doc.setLineWidth(0.1);
        doc.line(14, 168, 14, 65);

        doc.setLineWidth(0.1);
        doc.line(100, 120, 100, 160).setFont(undefined, 'normal');

        var lMargin = 18; //left margin in mm
        var rMargin = 18; //right margin in mm
        var pdfInMM = 210;  // width of A4 in mm
        var paragraph = this.editedItem.descripcion;

        doc.setFontSize(9);
        var lines = doc.splitTextToSize(paragraph, (pdfInMM-lMargin-rMargin));
        doc.text(lMargin,99,lines).setFont(undefined, 'bold');
   
        doc.barcode("barcodeValue", {
            width: 0.3,
            fontSize: 50,
            textColor: "#000000",
            x: 15,
            y: 145
        })

       let datosPDF = []
       let arrayDatos = []
       
      for ( let i = 0; i < this.desserts.length; i++) {
      
        arrayDatos[0] = this.desserts[i].numero_activo
        arrayDatos[1] = this.desserts[i].nombre_marca
        arrayDatos[2] = this.desserts[i].nombre_modelo
        arrayDatos[3] = this.desserts[i].numero_serie
        datosPDF.push(arrayDatos)
        // datosPDF[i] = arrayDatos
        
      }

        autoTable(doc, {
           
            margin: { top: 160, rigth: 100, bottom: 30 },
            theme: 'grid',
            tableWidth: 'auto',
            head: [['Activo', 'Marca', 'Modelo', 'Serie']],
            body: datosPDF
        })

    

        doc.save("Documento_ " + this.editedItem.codigo);
       }
        
    
       
    }
}
</script>
<style>
.my-input input{
  text-transform: uppercase;
}

#cabeceraTitulo{
   padding: 13px;
   border-left: 15px solid#1F618D;
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

#descripcionArticulo{
   font-family: "Trebuchet MS", Helvetica, sans-serif;
   font-size: 18px;  
}

#datosArticulo{
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
    padding: 1px
}

#cabeceraModalArticulos {
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif; 
    padding: 15px; 
}

#btnAccion{
    font-family: "Trebuchet MS", Helvetica, sans-serif; 
    padding: 15px; 
    color: white;
    height:50px;
    width:100%;
}
</style>