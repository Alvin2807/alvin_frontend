<template>
 <v-app>
   <v-container>
     <v-card class="elevation-0">
       <v-toolbar class="elevation-0" id="cabeceraTitulo">
         <div>
            <h3 id="titulo">{{titulo.toUpperCase()}} <span>{{editedItem.orden_compra}}</span></h3>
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
         
          <v-stepper
            v-model="formulario"
            vertical
            class="elevation-0"
          >
          <v-toolbar class="elevation-0">
            <v-spacer></v-spacer>
            <v-btn-toggle v-model="botonesAcciones">
              <v-btn
                text
                outlined
                color="#1A5276"
                :loading="btnConfirmar"
                @click="confirmar()"
              >
              <v-icon color="#1A5276">done</v-icon>
              confirmar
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
              <span id="campoObligarorioOrden">Campos requeridos*</span>
              <v-card class="elevation-0">
               <v-container>
                 <v-form ref="validarDatosGenerales">
                  <v-row class="mt-2">
                    <span class="text-sm-body-2 font-weight-medium">Orden de compra
                      <p>{{editedItem.orden_compra}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Fecha de orden
                      <p>{{fecha_orden}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">No. de nota
                      <p>{{editedItem.no_nota}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Fecha de nota
                      <p>{{fecha_nota}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Fecha de refrendo
                      <p>{{fecha_referendo}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Fecha de publicación
                      <p>{{fecha_publicacion}}</p>
                    </span>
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
                            :max="nowDate"
                            :min="editedItem.fecha_orden"
                        >
                        </v-date-picker>
                      </v-menu>
                    </v-col>
                    <span class="text-sm-body-2 font-weight-medium mx-3">No. solicitud en línea
                      <p>{{editedItem.no_solicitud_linea}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium">No. solicitud de Bienes
                      <p>{{editedItem.no_solicitud_bienes}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Departamento Interno
                      <p>{{editedItem.seccion_interna}}</p>
                    </span>
                  </v-row>
                  <v-row>
                    <span class="text-sm-body-2 font-weight-medium">Solicitado por
                      <p>{{editedItem.solicitado_por}}</p>
                    </span>
                  </v-row>
                  <v-row>
                      <span class="text-sm-body-2 font-weight-medium">Aprobado por
                      <p>{{editedItem.aprobado_por}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Plazo de entrega
                      <p>{{editedItem.plazo_entrega}} {{editedItem.termino_entrega}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Fecha Aproximada de Entrega
                      <p>{{editedItem.fecha_aprox_entrega}}</p>
                    </span>
                    <span class="text-sm-body-2 font-weight-medium mx-3">Proveedor
                      <p>{{editedItem.proveedor}}</p>
                    </span>
                  </v-row>
                  <v-row>
                    <v-col
                      cols="12"
                      sm="6"
                      md="12"
                    >
                      <v-textarea
                          v-model="editedItem.observacion"
                          name="input-7-1"
                          label="Observación"
                          class="caption my-input"
                          color="#1A5276"
                          hint="La observación solo puede ser menos de 100 caracteres."
                          no-resize
                          rows="2"
                          dense
                          :counter="1000"
                          maxlength="1000"
                          autocomplete="off"
                      >
                      </v-textarea>
                    </v-col>
                  </v-row>
                 </v-form>
               
               </v-container>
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
                  <v-btn-toggle
                    v-model="botones_lugar"
                  >
                    <v-tooltip top>
                      <template v-slot:activator="{on,attrs}">
                        <v-btn
                          class="elevation-0 white--text"
                           color="#1A5276"
                          :loading="btnSitio"
                          v-on="on"
                          v-bind="attrs"
                          :disabled="disabledSitio"
                          @click="cambiarTodoSitio()"
                        >
                        sitio
                        </v-btn>
                      </template>
                      <span>Cambiar todo a sitio</span>
                    </v-tooltip>

                    <v-tooltip top>
                      <template v-slot:activator="{on,attrs}">
                        <v-btn
                          class="elevation-0 white--text"
                          color="#1A5276"
                          :loading="btnAlmacen"
                          v-on="on"
                          v-bind="attrs"
                          :disabled="disabledAlmacen"
                          @click="cambiarTodoAlmacen()"
                        >
                        almacén
                        </v-btn>
                      </template>
                      <span>Cambiar todo a almacén</span>
                    </v-tooltip>
                    <v-btn
                      color="#1A5276"
                      class="white--text"
                    @click="formulario = 1"
                    >
                    atras
                    <v-icon class="mx-1 white--text">skip_previous</v-icon>
                    </v-btn>
                   
                  </v-btn-toggle>
                <div
                  v-for="(articulo, index) in editedItem.articulosCompras"
                  v-bind:key="articulo + index"
                >
                <v-toolbar class="mt-2 elevation-0" style="border-bottom:1px solid black">
                  <h3 class="mt-3 red--black">N° item: {{articulo.item}}</h3>
                  <v-spacer></v-spacer>
                </v-toolbar>
                  <v-row class="mt-3 mx-3 text-sm-body-2 font-weight-medium">
                    <span>Código
                      <p>{{articulo.codigo}}</p>
                    </span>
                    <span class="mx-3">Artículo
                      <p>{{articulo.descripcion}}</p>
                    </span>
                    <span class="mx-3 text-center">Cantidad Pedida
                      <p>{{articulo.cantidad_pedida}}</p>
                    </span>
                    <span class="mx-3 text-center">Cantidad Recibida
                      <p>{{articulo.cantidad_recibida}}</p>
                    </span>
                    <span class="mx-3 text-center">Cantidad Pendiente
                      <p>{{articulo.cantidad_pendiente = articulo.cantidad_pedida - articulo.cantidad_recibida}}</p>
                    </span>
                    <v-col 
                      cols="12"
                      sm="6"
                      md="1"
                    >
                    <v-text-field 
                        v-model="articulo.cantidad_confirmar"
                        color="#1A5276"
                        maxlength="12"
                        label="Confirmar"
                        class="caption my-input" 
                        autocomplete="off" 
                        type="number"
                        min="1"
                        :max="articulo.cantidad_pendiente"
                        dense
                        :rules="numberRule"
                        @input="verificarCantidad(index)"
                    >
                    </v-text-field>
                    </v-col>
                  
                    <v-col 
                      cols="12"
                      sm="6"
                      md="2"
                    >
                      <v-autocomplete
                          v-model="articulo.recibir_en"
                          :items="recibir_en_datos"
                          item-text="descripcion"
                          item-value="id"
                          dense
                          label="Recibir en"
                          class="caption my-input"
                          color="#1A5276"
                          autocomplete="off"
                          no-data-text="No hay datos disponibles"
                          :rules="$rules.required"
                          @change="verificarLugarRecibido(articulo,index)"
                      >
                      </v-autocomplete>
                    </v-col>

                    <v-col
                      cols="12"
                      sm="2"
                    >
                      <v-autocomplete
                        v-model="articulo.id_localizacion"
                        dense
                        :items="localizaciones"
                        item-text="localizacion"
                        item-value="id_localizacion"
                        class="caption my-input"
                        no-data-text="No hay datos disponibles"
                        label="Localización"
                        color="#1A5276"
                        :disabled="articulo.recibir_en == 'A'"
                        :rules="articulo.recibir_en !== 'A' ? $rules.required : []"
                      >
                      </v-autocomplete>
                    </v-col>
                   
                    <v-tooltip left v-if="contarArray > 1">
                      <template v-slot:activator="{on, attrs}">
                        <v-btn
                          v-on="on"
                          v-bind="attrs"
                          md
                          fab
                          text
                          color="#1A5276"
                          class="mt-3"
                          @click="confirmarParcial(index,articulo)"
                        >
                        <v-icon>create</v-icon>
                        </v-btn>
                      </template>
                      <span>Confirmar parcial</span>
                    </v-tooltip>
                  </v-row>
                  <v-row>
                  <v-alert
                    v-if="articulo.alert"
                    dense
                    type="error"
                    class="mx-5"
                  >
                  La cantidad a confirmar se excede de la cantidad pendiente
                  </v-alert>
                  </v-row>
                </div>
               </v-form>
              </v-card>
            </v-stepper-content>
          </v-stepper>
        </v-card-text>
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
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapActions, mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
import API from '@/api'
export default {
  name: 'SiFrontendConfirmarSolicitud',

  data() {
    return {
      editedTitulo:-1,
      recibir_data:'',
      overlay:false,
      botonesAcciones:null,
      btnConfirmar:false,
      loader:null,
      btnSitio:false,
      btnAlmacen:false,
      disabledAlmacen:false,
      disabledSitio:false,
      formulario:1,
      botones_lugar:null,
      btnSiguiente:false,
      opacity:0,
      menuFechaF: false,
      modalFechaFactura: false,
      menuFechaFactura: false,
      nowDate: new Date().toISOString().slice(0,10),
      date: new Date(), 
      numberRule: 
      [
        value => !!value || 'Campo obligatorio.',
        v => v > 0 || 'El valor debe ser mayor a cero'
      ],
      editedItem:{
        usuario:'',
        articulosCompras:[
          {
            cantidad_confirmar:'',
            id_localizacion:'',
            alert:false,
          }
        ]
        },

        recibir_en_datos:[
          {
            id:'A',
            descripcion:'EN ALMACÉN'
          },
          {
            id:'S',
            descripcion:'EN SITIO'
          }
        ],
        localizaciones:[],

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
     ...mapState(['datos','loginDatos','pendientes']),
     titulo(){
       return this.editedTitulo === -1 ? 'Confirmar orden de compra ' : ''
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

    contarArray(){
      return this.editedItem.articulosCompras.length
    }


    
  },

  mounted() {
    this.informacion();
  },

  methods: {
     ...mapActions(['mostrarSolicitudPendientes']),

     informacion:function(){
      const codigo_despacho = localStorage.getItem('codigo_despacho');
      if (!codigo_despacho) {
      this.$router.push({path:'/'})
      } 
      this.loginDatos.codigo_despacho = codigo_despacho

       const solicitud = localStorage.getItem('id_solicitud');
       if (!solicitud) {
         this.$router.push({path:'/'})
       }

       this.datos.id_solicitud = solicitud
       API
       .get('detalle_compras_solicitud_compras_pendientes/' + this.datos.id_solicitud)
       .then(respuesta=>{
         let {data} = respuesta.data
         this.editedItem = data
         console.log(this.editedItem);
         for (let index = 0; index < this.editedItem.articulosCompras.length; index++) {
            this.editedItem.articulosCompras[index].cantidad_confirmar = this.editedItem.articulosCompras[index].cantidad_pedida - this.editedItem.articulosCompras[index].cantidad_recibida
            this.$set(
              this.editedItem.articulosCompras[index], 'recibir_en', "A",
              this.disabledAlmacen = true
            );
         }

       })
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

     siguiente:function(){
       if (this.$refs.validarDatosGenerales.validate()) {
        this.formulario = 2 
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

    cambiarTodoSitio:function(){
       this.loader = 'btnSitio'
       for (let index = 0; index < this.editedItem.articulosCompras.length; index++) {
          if (this.editedItem.fk_solicitado !== null) {
            API 
            .get('mostrar_localizaciones_deposito_tipo_inventario/' + this.editedItem.fk_solicitado)
            .then(respuesta=>{
              this.localizaciones = respuesta.data.data;
            })
          } else { 
              this.localizaciones.id_localizacion = null
          }
            this.$set(
              this.editedItem.articulosCompras[index], 'recibir_en', "S",
              this.disabledAlmacen = false,
              this.disabledSitio = true
            );
           
         }
    },

    cambiarTodoAlmacen:function(){
      this.loader = 'btnAlmacen'
      for (let index = 0; index < this.editedItem.articulosCompras.length; index++) {
          this.$set(
            this.editedItem.articulosCompras[index], 'recibir_en', "A",
            this.disabledAlmacen = true,
            this.disabledSitio = false,
            this.editedItem.articulosCompras[index].id_localizacion = ''
          );
          
        }
    },

    verificarLugarRecibido: function (articulo,index) { 
      this.$refs.validarDetalleArticulo.validate()
      if (articulo.recibir_en == 'A') {
        this.editedItem.articulosCompras[index].id_localizacion = ''
      } else if (this.editedItem.articulosCompras[index].recibir_en == 'S') {
        if (this.editedItem.fk_solicitado !== null) {
            API 
            .get('mostrar_localizaciones_deposito_tipo_inventario/' + this.editedItem.fk_solicitado)
            .then(respuesta=>{
              this.localizaciones = respuesta.data.data;
            })
          } else { 
              this.localizaciones.id_localizacion = null
          }
      }
      
    },

    confirmar:function(){
      if (this.$refs.validarDatosGenerales.validate() && this.$refs.validarDetalleArticulo.validate()) {
        this.loader = 'btnConfirmar'
        let { articulosCompras } = this.editedItem
            let cant = articulosCompras.filter(data =>data.cantidad_confirmar > data.cantidad_pendiente)
            if (cant.length > 0) {
              Swal.fire({
                icon: 'error',
                title: 'La cantidad a confirmar se excede de la cantidad pendiente',
                showConfirmButton:false,
                timer:2000
              })
            } else {
              let confirmar_en_almacen = []
              for (let index = 0; index < this.editedItem.articulosCompras.length; index++) {
                let recibir_en = this.editedItem.articulosCompras[index].recibir_en;
                 confirmar_en_almacen.push(recibir_en)
              }

              if (confirmar_en_almacen.includes("A") && confirmar_en_almacen.includes("S")) {
               Swal.fire({
                title: '¿Estas seguro de confirmar en sitio y en almacén?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
              }).then(async (result) => {
                if (result.isConfirmed) {
                 this.editedItem.usuario = this.loginDatos.fk_usuario
                 await API.put('confirmar_global_mixta', this.editedItem)
                 .then(respuesta=>{
                   if (respuesta.data.ok == true) {
                    this.mostrarSolicitudPendientes()
                    this.mensajeConfirmacionExistoso(respuesta.data.exitosoMixta)
                    this.$router.push({path:'/inicio'})
                   } else if (respuesta.data.ok == false) {
                     this.mensajeErroConfirmarMixta(respuesta.data.errorMixta)
                   }
                 })
                }
              })
              } else if (confirmar_en_almacen.includes("A")) {
                Swal.fire({
                  title: '¿Estas seguro de confirmar todo en almacén?',
                  icon: 'warning',
                  showCancelButton: true,
                  confirmButtonColor: '#3085d6',
                  cancelButtonColor: '#d33',
                  confirmButtonText: 'Sí',
                  cancelButtonText:'No'
              }).then(async(result) => {
                if (result.isConfirmed) {
                  this.editedItem.usuario = this.loginDatos.fk_usuario
                  await API .put('confirmar_toda_la_orden_de_compra_en_almacen', this.editedItem)
                  .then(respuesta=>{
                    if (respuesta.data.ok == true) {
                      this.mostrarSolicitudPendientes()
                      this.mensajeConfirmacionExistoso(respuesta.data.confirmado)
                      this.$router.push({path:'/inicio'})
                    } else if (respuesta.data.ok == false) {
                      this.mensajeErroConfirmar(respuesta.data.errorConfirmar)
                    }
                  })
                }
              })
              } else if (confirmar_en_almacen.includes("S")) {
               Swal.fire({
                  title: '¿Estas seguro de confirmar todo en sitio?',
                  icon: 'warning',
                  showCancelButton: true,
                  confirmButtonColor: '#3085d6',
                  cancelButtonColor: '#d33',
                  confirmButtonText: 'Sí',
                  cancelButtonText:'No'
                }).then(async(result) => {
                  if (result.isConfirmed) {
                    this.editedItem.usuario = this.loginDatos.fk_usuario
                   await API.put('confirmar_todo_en_sitio', this.editedItem)
                   .then(respuesta=>{
                     if (respuesta.data.ok == true) {
                       this.mostrarSolicitudPendientes()
                       this.mensajeConfirmacionExistosoSitio(respuesta.data.confirmadoSitio)
                       this.$router.push({path:'/inicio'})
                     } else if (respuesta.data.ok == false) {
                       this.mensajeErroConfirmarSitio(respuesta.data.errorConfirmarSitio)
                     }
                   })
                  }
                })
              }
            }
      
      } else {
        Swal.fire
        (
          {
            icon: 'info',
            title:'Faltan datos obligatorios por completar',
            showConfirmButton: false,
            timer: 1000
          }
        )
      }

    },

    mensajeConfirmacionExistoso(exitosoMixta) {
      Swal.fire
      (
          {
          icon: 'success',
          title: 'Genial!',
          text: exitosoMixta,
          showConfirmButton: false,
          timer: 2000
          }
      )
    },

    mensajeConfirmacionExistosoMixta(confirmado) {
      Swal.fire
      (
          {
          icon: 'success',
          title: 'Genial!',
          text: confirmado,
          showConfirmButton: false,
          timer: 2000
          }
      )
    },

    mensajeConfirmacionExistosoSitio(confirmadoSitio) {
      Swal.fire
      (
          {
          icon: 'success',
          title: 'Genial!',
          text: confirmadoSitio,
          showConfirmButton: false,
          timer: 2000
          }
      )
    },

    mensajeConfirmacionExistosoParcial(confirmadoParcial) {
      Swal.fire
      (
          {
          icon: 'success',
          title: 'Genial!',
          text: confirmadoParcial,
          showConfirmButton: false,
          timer: 2000
          }
      )
    },

    mensajeErroConfirmar: function (errorConfirmar) { 
        Swal.fire( 
        { 
            icon:'error',
            title:errorConfirmar,
            showConfirmButton: false,
            timer: 1500
        }
        )
    },

    mensajeErroConfirmarMixta: function (errorMixta) { 
        Swal.fire( 
        { 
            icon:'error',
            title:errorMixta,
            showConfirmButton: false,
            timer: 1500
        }
        )
    },

    mensajeErroConfirmarSitio: function (errorConfirmarSitio) { 
        Swal.fire( 
        { 
            icon:'error',
            title:errorConfirmarSitio,
            showConfirmButton: false,
            timer: 1500
        }
        )
    },

    mensajeErroConfirmarParcial: function (errorConfirmacionParcial) { 
        Swal.fire( 
        { 
            icon:'error',
            title:errorConfirmacionParcial,
            showConfirmButton: false,
            timer: 1500
        }
        )
    },

    verificarCantidad: function (index) {
      if (this.editedItem.articulosCompras[index].cantidad_confirmar > this.editedItem.articulosCompras[index].cantidad_pendiente) {
       
        this.editedItem.articulosCompras[index].alert = true
        this.$set(
            this.editedItem.articulosCompras,
            index,
            this.editedItem.articulosCompras[index]
          );

      } else if (this.editedItem.articulosCompras[index].cantidad_confirmar <= this.editedItem.articulosCompras[index].cantidad_pendiente) {
          this.editedItem.articulosCompras[index].alert = false
          this.$set(
          this.editedItem.articulosCompras,
          index,
          this.editedItem.articulosCompras[index]
        );
      
      } 
   
      
    },

    confirmarParcial: function(index,articulo){
      if (this.$refs.validarDatosGenerales.validate() && this.$refs.validarDetalleArticulo.validate()) {
        if (articulo.recibir_en == 'A') {
          this.recibir_data = 'Almacén'
        } else if (articulo.recibir_en == 'S') {
          this.recibir_data = 'Sitio'
        }
        Swal.fire({
          title: '¿Estas seguro de confirmar en ' + this.recibir_data + ' ?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Sí',
          cancelButtonText:'No'
        }).then(async (result) => {
          if (result.isConfirmed) {
            await API.put('confirmar_pacial_solicitud',{
              id_detalle: this.editedItem.articulosCompras[index].id_detalle,
              id_solicitud: this.editedItem.id_solicitud,
              recibir_en: this.editedItem.articulosCompras[index].recibir_en,
              cantidad_confirmar: this.editedItem.articulosCompras[index].cantidad_confirmar,
              fk_articulo: this.editedItem.articulosCompras[index].fk_articulo,
              id_localizacion: this.editedItem.articulosCompras[index].id_localizacion,
              usuario: this.loginDatos.fk_usuario,
              no_factura: this.editedItem.no_factura,
              fecha_factura: this.editedItem.fecha_factura
            })
            .then(respuesta=>{
              if (respuesta.data.ok == true) {
                this.informacion()
                this.mensajeConfirmacionExistosoParcial(respuesta.data.confirmadoParcial)
              } else if (respuesta.data.ok == false) {
                this.mensajeErroConfirmarParcial(respuesta.errorConfirmacionParcial)
              }
            })
          }
        })
      } else {
        Swal.fire
        (
          {
            icon: 'info',
            title:'Faltan datos obligatorios por completar',
            showConfirmButton: false,
            timer: 1000
          }
        )
      }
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

.my-input input {
  text-transform: uppercase;
}
</style>