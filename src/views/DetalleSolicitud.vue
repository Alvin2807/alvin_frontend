<template>
   <v-app>
      <v-container>
          <v-card class="elevation-0">
            <v-toolbar flat  id="cabecera">
                <div class="text-center">
                    <h3 id="titulo">{{tituloFormulario.toUpperCase()}} {{editedItem.orden_compra}} ({{ editedItem.estado_solicitud }})</h3>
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
             <v-toolbar class="mt-2" flat>
                 <v-spacer></v-spacer>
                <v-btn-toggle
                    v-model="botonesAccion"
                >
                    <v-btn
                        class="elevation-0" 
                        color="#1A5276" 
                        text
                        sm
                        outlined
                        :loading="btnGenerarPDF"
                        @click="imprimir()"
                    ><v-icon color="#1A5276">print</v-icon>
                        imprimir
                    </v-btn>
                </v-btn-toggle>

             </v-toolbar>
                <v-row class="font-weight-medium text-md-body-1 mt-3 mx-2">
                    <v-col
                        cols="12"
                        sm="6"
                        md="3"
                    >
                    <v-text-field
                        v-model="editedItem.orden_compra"
                        type="text"
                        color="#1A5276"
                        label=" N° de orden de compra"
                        class="caption my-input"
                        maxlength="10"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_orden"
                        type="text"
                        color="#1A5276"
                        label=" Fecha de orden"
                        class="caption my-input"
                        dense
                        autocomplete="off"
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
                        v-model="editedItem.no_nota"
                        type="text"
                        color="#1A5276"
                        label="No de nota"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_nota"
                        type="text"
                        color="#1A5276"
                        label="Fecfa de nota"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_referendo"
                        type="text"
                        color="#1A5276"
                        label="Fecfa de referendo"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_publicacion"
                        type="text"
                        color="#1A5276"
                        label="Fecfa depublicación"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="editedItem.no_factura"
                        type="text"
                        color="#1A5276"
                        label="No de factura"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>

                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_factura"
                        type="text"
                        color="#1A5276"
                        label="Fecha de factura"
                        class="caption my-input"
                        dense
                        autocomplete="off"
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
                        v-model="editedItem.no_solicitud_bienes"
                        type="text"
                        color="#1A5276"
                        label="No de solicitud de Bienes"
                        class="caption my-input"
                        dense
                        autocomplete="off"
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
                        v-model="editedItem.no_solicitud_linea"
                        type="text"
                        color="#1A5276"
                        label="No de solicitud de línea"
                        class="caption my-input"
                        dense
                        autocomplete="off"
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
                        v-model="editedItem.aprobado_por"
                        type="text"
                        color="#1A5276"
                        label="Aprobado por"
                        class="caption my-input"
                        dense
                        autocomplete="off"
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
                        v-model="editedItem.proveedor"
                        type="text"
                        color="#1A5276"
                        label="Proveedor"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="6"
                    >
                    <v-text-field
                        v-model="editedItem.seccion_interna"
                        type="text"
                        color="#1A5276"
                        label="Departamento interno"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="editedItem.plazo_entrega"
                        type="text"
                        color="#1A5276"
                        label="Plazo de entrega"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_aprox_entrega"
                        type="text"
                        color="#1A5276"
                        label="Fecha Aprox. de entrega"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_real_entrega"
                        type="text"
                        color="#1A5276"
                        label="Fecha real de entrega"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
                     <v-col
                        cols="12"
                        sm="6"
                        md="2"
                    >
                    <v-text-field
                        v-model="fecha_real_entrega"
                        type="text"
                        color="#1A5276"
                        label="Fecha real de entrega"
                        class="caption my-input"
                        dense
                        autocomplete="off"
                        readonly
                    >
                    </v-text-field>
                    </v-col>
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
                        autocomplete="off"
                        readonly
                    >
                    </v-textarea>
                    </v-col>
                </v-row>
               <v-toolbar flat>
                   <v-spacer></v-spacer>
                <v-col
                    cols="3"
                    sm="3"
                >
                    <v-text-field
                        v-model="busqueda"
                        label="Buscar por código, artículo y estado"
                        single-line
                        dense
                        hide-details
                        clearable
                        class="caption"
                        color="#1A5276"  
                        placeholder="Buscar por código, artículo y estado"
                        append-icon="mdi-magnify"
                    >
                    </v-text-field>
                </v-col>
               </v-toolbar>
                <v-data-table
                    no-data-text="No hay artículos para mostrar"
                    :footer-props="{itemsPerPageText:'Artículos por páginas'}"
                    :items-per-page="5"
                    :headers="campos"
                    no-results-text="No se encontro resultados"
                    :search="busqueda"
                    :loading="datosInfo"
                    :items="editedItem.articulosCompras"
                    loading-text="Cargando por favor espere..."
                >
                    
                </v-data-table>
          </v-card>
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
   </v-app>
</template>
<script>
import {mapState} from 'vuex'
import API from '@/api'
import autoTable from 'jspdf-autotable'
import { jsPDF } from "jspdf";
import mpImg from '@/assets/logoMP.js';
export default {
    name: 'SiFrontendDetalleSolicitud',

    data() {
        return {
            titulo: -1,
            overlay:false,
            opacity:0,
            busqueda:'',
            datosInfo:true,
            loader:null,
            editedItem:{},
            pazoTiempo:'',
            botonesAccion:null,
            btnGenerarPDF:false,
            articulos:[],
            campos:
            [
                {text:'Código', value:'codigo'},
                {text:'Descripción', value:'descripcion'},
                {text:'Marca', value:'marca', filterable:false},
                {text:'Modelo', value:'modelo', filterable:false},
                {text:'Cant. pedida', value:'cantidad_pedida', filterable:false},
                {text:'Cant. recibida', value:'cantidad_recibida', filterable:false},
                {text:'Recibida en almacén', value:'cantidad_almacen', filterable:false},
                {text:'Recibida en sitio', value:'cantidad_sitio', filterable:false},
                {text:'Localización', value:'localizacion', filterable:false},
                {text:'Estado', value:'estado_detalle'}
            ],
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
                tituloOrdenCompra:'ORDEN DE COMPRA A CRÉDITO',
                tituloDatosProveedor:'DATOS DE PROVEEDOR',
                tituloDatosEntrega:'DATOS DE ENTREGA',
                no_solicitud_linea:'No. Solicitud en línea:',
                no_solicitud_bienes: 'No. Solicitud de Bienes:',
                fecha_orden:'Fecha de la O/Compra:',
                orden_compra:'No. de la O/Compra:',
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
                sub_total_orden:'Subtotal de la Orden',
                total_itbms:'Total de ITBMS',
                total_orden:'Total de la Orden',
                observacion:'Observacion:',
               
            },
        };
    },

    watch: {
        loader(){
            const l = this.loader
            this[l] = !this[l]
            setTimeout(() =>(this[l] = false), 1000)
            this.loader = null
        }
    },

    computed: {
        ...mapState(['loginDatos','datos']),
        tituloFormulario(){
            return this.titulo === -1 ? 'detalle de orden de compra ' : ''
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

        fecha_publicacion: { 
            get() {
                    return this.formatoFechaPublicacion(this.editedItem.fecha_publicacion)
                },
                set() {
                    this.editedItem.fecha_publicacion = null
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

        fecha_aprox_entrega: {
            get() {
                return this.formatoFechaAproxEntrega(this.editedItem.fecha_aprox_entrega)
            },
            set() {
                this.editedItem.fecha_aprox_entrega = null
                
            }
        },

        fecha_real_entrega: {
            get() {
                return this.formatoFechaRealEntrega(this.editedItem.fecha_real_entrega)
                 
            },
            set() {
                this.editedItem.fecha_real_entrega = null
                
                
            }
        },

        plazo(){
            return this.editedItem.plazo_entrega 
        }
    },

    mounted() {
        this.informacion()
    },

    methods: {

        informacion(){
            const codigo_despacho = localStorage.getItem('codigo_despacho');
            if (!codigo_despacho) {
               this.$router.push({path:'/'}) 
            }

            this.loginDatos.codigo_despacho = codigo_despacho
            this.mostrarData()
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

        async mostrarData(){
            const solicitudes = localStorage.getItem('id_solicitud')
            if ( !solicitudes) {
                this.$router.push({path:'/solicitudes'}); 
            } 
            this.datos.id_solicitud = solicitudes 
            this.datosInfo = true
            const respuesta = await API.get('detalle_de_solicitud_mias/' + this.datos.id_solicitud)
            this.editedItem = respuesta.data.data;
           
            if (this.editedItem.termino_entrega == 'Término de Entrega') {
                this.editedItem.termino_entrega = ''
            } else if (this.editedItem.plazo_entrega == null) {
                this.editedItem.plazo_entrega = ''
            } else  {
                this.plazoTiempo = this.editedItem.plazo_entrega + ' ' +  this.editedItem.termino_entrega;
                this.editedItem.plazo_entrega = this.plazoTiempo
            }
            this.datosInfo = false
            
            return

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

        formatoFechaPublicacion (fechPublicacion) { 
            if (!fechPublicacion) return null
                const [year, month, day] = fechPublicacion.split('-')
            return `${day}/${month}/${year}`
        },

        formatoFechaFactura (fechFactura) {
            if (!fechFactura) return null
                const [year, month, day] = fechFactura.split('-')
            return `${day}/${month}/${year}`
        },

        formatoFechaAproxEntrega (fechAproxEntr) {
            if (!fechAproxEntr) return null
                const [year, month, day] = fechAproxEntr.split('-')
            return `${day}/${month}/${year}`
        },

        formatoFechaRealEntrega (fechRealEntr) {
            if (!fechRealEntr) return null
                const [year, month, day] = fechRealEntr.split('-')
            return `${day}/${month}/${year}`
        },

         imprimir: function () { 
            this.loader = 'btnGenerarPDF'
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

                if (this.datosPDF.plazo_entrega === null || this.datosPDF.plazo_entrega === '') {
                    this.datosPDF.plazo_entrega = ''
                    this.datosPDF.periodo_entrega = ''
                    this.fecha_aprox_entrega = ""  
                }

                if (this.datosPDF.no_solicitud_bienes === null) {
                    this.datosPDF.no_solicitud_bienes = ''
                }

                if (this.datosPDF.no_solicitud_linea === null) {
                    this.datosPDF.no_solicitud_linea = ''
                }

                if (this.datosPDF.termino_entrega === "Término de Entrega") {
                    this.datosPDF.termino_entrega = ''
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

                //Linea de datos de orden de compra
                var lx = 10; // largo x
                var lyiz = 45; // largo y izquierdo
                var lydr = 45; // largo y derecho
                var ancho = 200;
                doc.line(lx, lyiz, ancho, lydr).setFont(undefined, 'bold');
                doc.setLineWidth(0.1);

                //Titulo de orden de compra
                doc.setFontSize(10);
                var ax = 100; // lado x
                var by = 50; // lado y
                doc.text(ax, by, this.datosTitulos.tituloOrdenCompra ,'center').setFont(undefined, 'bold');

                    //No solicitud en linea
                doc.setFontSize(8);
                var tix = 11; // titulo lado x
                var tiy = 60; // titulo lado y
                var campx = 50; // campo lado x
                var campy = 60; // campo lado y
                var lsx = 50; // lado x 
                var lsy = 61; // lado y izquierdo
                var lyb = 61; //lado y derecho
                var anchoa = 100; // ancho
                doc.text(tix, tiy, this.datosTitulos.no_solicitud_linea).setFont(undefined, 'normal');
                doc.text(campx, campy, this.datosPDF.no_solicitud_linea).setFont(undefined, 'normal');
                doc.line(lsx, lsy, anchoa, lyb).setFont(undefined, 'bold');
                doc.setLineWidth(0.1);

                // No solicitud de bienes
                doc.setFontSize(8);
                var sx = 11; // lado x
                var sy = 66; // lado y
                var dx = 50;
                var dy = 66;
                var lnxa = 50; //linea x 
                var lnyb = 67; // linea y izquierda
                var lnyy = 67; // linea y derecha
                var anchoS = 100; //ancho
                doc.text(sx, sy, this.datosTitulos.no_solicitud_bienes).setFont(undefined, 'normal');
                doc.text(dx, dy, this.datosPDF.no_solicitud_bienes).setFont(undefined, 'normal');
                doc.line(lnxa , lnyb, anchoS, lnyy).setFont(undefined, 'bold');
                doc.setLineWidth(0.1);

                //Fecha de orden
                doc.setFontSize(8);
                doc.text(x = 130, y = 60, this.datosTitulos.fecha_orden).setFont(undefined, 'normal');
                doc.text(x = 170, y = 60, this.datosPDF.fecha_orden.substr(0, 10)).setFont(undefined, 'normal');
                doc.line(x =170,  y = 61,  a = 198, y = 61).setFont(undefined, 'bold');
                doc.setLineWidth(0.1);

                //Orden de compra
                doc.setFontSize(8);
                doc.text(x = 130, y = 66, this.datosTitulos.orden_compra).setFont(undefined, 'normal');
                doc.text(x = 170, y = 66, this.datosPDF.orden_compra).setFont(undefined, 'normal');
                doc.line(x = 170, y = 67, a = 198, y = 67).setFont(undefined, 'bold');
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

                var lMargin  = 45; // Margin inzquierdo
                var rMargin  = 45; //Margin dereho
                var pdMargin = 230; // Ancho oj A4
                var solicitadoPor = this.datosPDF.solicitado_por
                doc.setFontSize(8);
                doc.text( x = 11,  y = 118, this.datosTitulos.unidad_solicitante).setFont(undefined, 'normal');
                var lines = doc.splitTextToSize(solicitadoPor, (pdMargin-lMargin-rMargin));
                doc.text(lMargin,  y = 118, lines).setFont(undefined, 'bold');
                doc.setLineWidth(0.1);

                // plazo de entrega
                doc.setFontSize(8);
                doc.text( x = 11,  y = 128, this.datosTitulos.plazo_entrega).setFont(undefined, 'normal');
                doc.text( x = 45,  y = 128, this.datosPDF.plazo_entrega  + ' ' + this.datosPDF.termino_entrega).setFont(undefined, 'normal');
                doc.line( x = 45,  y = 129,  a = 80,  y = 129).setFont(undefined, 'bold');
                doc.setLineWidth(0.1);

                //Fecha aproximada de entrega
                doc.setFontSize(8);
                doc.text( x = 83,  y = 128,  this.datosTitulos.fecha_aprox_entrega).setFont(undefined, 'normal');
                doc.text( x = 120, y = 128,  this.fecha_aprox_entrega).setFont(undefined, 'normal');
                doc.line( x = 120, y = 129,  a = 150, y = 129).setFont(undefined, 'normal');
                doc.setLineWidth(0.1);

                doc.line( x = 10,  y = 133, a = 200,  y = 133).setFont(undefined, 'bold'); //Linea horizontal de arriba-encabezado
                doc.setLineWidth(0.1);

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
                doc.text( x = 140, y , this.datosTitulos.sub_total_orden).setFont(undefined, 'normal');
                doc.text( x = 180, y ,  String(this.editedItem.sub_total)).setFont(undefined, 'bold');

                doc.setFontSize(10);
                y = doc.lastAutoTable.finalY + 15
                doc.text( x = 143, y, this.datosTitulos.total_itbms).setFont(undefined, 'normal');
                doc.text( x = 180, y, String(this.editedItem.itbms)).setFont(undefined, 'bold');

                //Total de orden de compra
                doc.setFontSize(10);
                y = doc.lastAutoTable.finalY + 20
                doc.text( x = 145, y , this.datosTitulos.total_orden).setFont(undefined, 'normal');
                doc.text( x = 180, y , String(this.editedItem.total)).setFont(undefined, 'bold');
                
                
                }
                    addFooters(doc)
                doc.save("Orden_de_compra_" + this.datosPDF.orden_compra);
                
            })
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

#titulo{
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  color: #1A5276;
  font-size: 15px;
}

#cabecera{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}
</style>