<template>
   <v-app  style="background:#D5DBDB;">
      <v-container>
        <v-card class="elevation-0 mt-5">
            <div id="cabeceraTituloDetalle">
                <h3 id="titulo">{{titulo.toUpperCase()}}</h3>
            </div>  
            <v-divider></v-divider>
            <v-card-text>
              <v-form>
              
                 <v-container>
                    <v-row>
                        <span>Código
                            <p>{{editedItem.codigo}}</p>
                        </span>

                        <span class="mx-3">Artículo
                            <p>{{editedItem.descripcion}}</p>
                        </span>

                        <span class="mx-3">Marca
                            <p>{{editedItem.nombre_marca}}</p>
                        </span>

                        <span class="mx-3">Modelo
                            <p>{{editedItem.nombre_modelo}}</p>
                        </span>

                        <span class="mx-3">¿Requiere Activo?
                            <p class="text-center">{{editedItem.requiere_activo}}</p>
                        </span>

                        <span class="mx-3">Cantidad en Stock
                            <p class="text-center">{{editedItem.cantidad_stock}}</p>
                        </span>
                        
                    </v-row>

                    <v-row class="mt-3">
                        <span class="mx-3">Despacho
                            <p class="text-center">{{editedItem.despacho}}</p>
                        </span>
                    </v-row>

                    <v-row class="mt-3">
                        <span class="mx-3">Deposito
                            <p class="text-center">{{editedItem.deposito}}</p>
                        </span>

                         <span class="mx-3">Localización
                            <p class="text-center">{{editedItem.localizacion}}</p>
                        </span>
                    </v-row>
                  
                
                 </v-container>
                        <v-toolbar class="elevation-1">
                            <h3 class="text-md-body-1 font-weight-medium">Detallar artículo</h3>
                        </v-toolbar>
                     
                        <v-form ref="validacion">
                            <div 
                                v-for="(articulo, detalle) in detalleArticulos"
                                v-bind:key="articulo + detalle"
                            >
                                <h3 class="mt-3 font-weight-bold">N° {{articulo.no_item}}</h3>
                                <v-alert
                                        dense
                                        type="error"
                                        text
                                        class="mt-5"
                                        width="300px"
                                        v-if="articulo.verificarExisteActivo"
                                        >
                                        El número de activo existe
                                    </v-alert>

                                    <v-alert
                                        dense
                                        text
                                        type="error"
                                        class="mt-5"
                                        width="300px"
                                        v-if="articulo.verificarExisteSerie"
                                        >
                                        El número de serie existe
                                    </v-alert>

                                    <v-alert
                                        dense
                                        type="error"
                                        text
                                        class="mt-5"
                                        width="300px"
                                        v-if="articulo.verificarExisteActivoLista"
                                        >
                                        El número de activo ingresado ya existe en la lista
                                    </v-alert>

                                    <v-alert
                                        dense
                                        type="error"
                                        class="mt-5"
                                        text
                                        width="300px"
                                        v-if="articulo.verificarExisteSerieLista"
                                        >
                                        El número de serie ingresado ya existe en la lista
                                    </v-alert>

                                   
                                <v-row class="mt-3">
                                     
                                    <v-col 
                                        cols="12"
                                        sm="4"
                                    >
                                    <v-text-field
                                        v-model="articulo.numero_activo"
                                        label="Activo"
                                        dense
                                        color="#1A5276"
                                        maxlength="15"
                                        class="caption my-input"
                                      
                                        autocomplete="off"
                                        :disabled="editedItem.requiere_activo == 'NO'"
                                        :rules="editedItem.requiere_activo == 'SI' ? $rules.required : []"
                                        @input="verificarActivoExiste(articulo)"
                                    >
                                    </v-text-field>
                                    </v-col>
                                   

                                    <v-col 
                                        cols="12"
                                        sm="4"
                                    >
                                    <v-text-field
                                        v-model="articulo.numero_serie"
                                        label="Serie"
                                        dense
                                        color="#1A5276"
                                        maxlength="50"
                                        class="caption my-input"
                                        autocomplete="off"
                                        @input="verificarSerieExiste(articulo)"
                                    >
                                    </v-text-field>
                                    </v-col>

                                    <v-col 
                                        cols="12"
                                        sm="2"
                                    >
                                    <v-text-field
                                        v-model="articulo.codigo_barra"
                                        label="Código de barra"
                                        dense
                                        color="#1A5276"
                                        maxlength="20"
                                        class="caption my-input"
                                        autocomplete="off"
                                    >
                                    </v-text-field>
                                    </v-col>

                                    <v-col 
                                        cols="12"
                                        sm="2"
                                    >
                                    <v-autocomplete
                                        v-model="articulo.id_color"
                                        label="Color"
                                        :items="colores"
                                        item-text="descripcion"
                                        item-value="id_color"
                                        no-data-text="No hay datos disponible"
                                        dense
                                        color="#1A5276"
                                        maxlength="100"
                                        class="caption my-input"
                                        autocomplete="off"
                                        clearable
                                    >
                                    </v-autocomplete>
                                    </v-col>

                                    <v-col 
                                        cols="12"
                                        sm="12"
                                    >
                                    <v-textarea
                                        v-model="articulo.descripcion"
                                        label="Descripción"
                                        dense
                                        color="#1A5276"
                                        maxlength="1000"
                                        class="caption my-input"
                                        counter="1000"
                                        autocomplete="off"
                                        rows="2"
                                        :rules="editedItem.requiere_activo == 'NO' ? $rules.required : []"
                                    >
                                    </v-textarea>
                                    </v-col>
                                    
                                </v-row>
                                

                            </div>
                        </v-form>
              </v-form>
            </v-card-text>
            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                    color="red"
                    class="elevation-0 white--text"
                    @click="limpiarDetalle()"
                >
                    limpiar
                </v-btn>

                <v-btn
                    color="#1A5276"
                    class="elevation-0 white--text"
                    :loading="btnRegistrar"
                    :disabled="btnRegistrarDetalle"
                    @click="registrarDetalle()"
                >
                    registrar
                </v-btn>
               
            </v-card-actions>
        </v-card>
      </v-container>
   </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
import {mapState} from 'vuex'
export default {
    name: 'SiFrontendDetalleArticulo',

    data() {
        return {
            editedTitulo:-1,
            btnRegistrar:false,
            loader:null,
            btnRegistrarDetalle:false,
            editedItem:{},
            detalleArticulos:[
                {
                    no_item: 1 ,
                    fk_ubicacion:'',
                    fk_detalle_compra:'',
                    fk_fer_localizacion:'',
                    numero_activo:'',
                    numero_serie:'',
                    codigo_barra:'',
                    id_color:'',
                    descripcion:'',
                    usuario:'',
                    requiere_activo:'',
                    verificarExisteActivo:false,
                    verificarExisteActivoLista:false,
                    verificarExisteSerie:false,
                    verificarExisteSerieLista:false,
                }
            ],
            colores:[]
        };
    },

    watch: {
        loader () {
            const l = this.loader
            this[l] = !this[l]

            setTimeout(() => (this[l] = false), 2000)

            this.loader = null
        },
    },

    computed: {
        ...mapState(['loginDatos']),
        titulo(){
            return this.editedTitulo === -1 ? 'registrar de detalle de artículo' : ''
        },

        cantArrayDetalles () {
            return this.detalleArticulos.length
        },
    },

    mounted() {
        this.mostrarInformacion()
        this.mostrarColor()
    },

    methods: {
        mostrarInformacion:function(){
            const detalleArticulo = localStorage.getItem('id_ubicacion');
            if (!detalleArticulo) {
               this.$router.push({path:'/ubicaciones_de_articulos'}) 
            }
           
            API
            .get('mostrar_localizaciones_detalle_fr/' + detalleArticulo)
            .then(respuesta=>{
                let {data} = respuesta.data
                this.editedItem = data;
               for (let index = 0; index < this.detalleArticulos.length; index++) {
                
                this.detalleArticulos[index].fk_ubicacion = this.editedItem.id_ubicacion
                this.detalleArticulos[index].fk_detalle_compra = parseInt(this.editedItem.fk_detalle_compra)
                this.detalleArticulos[index].fk_fer_localizacion = parseInt(this.editedItem.id_fer_localizacion)
                this.detalleArticulos[index].usuario = this.loginDatos.fk_usuario
                this.detalleArticulos[index].requiere_activo = this.editedItem.requiere_activo
                   
               }
                for (let i = 0; i < this.editedItem.cantidad_stock - 1; i++) {
                 
                   this.detalleArticulos.push({
                      
                        no_item: this.cantArrayDetalles + 1,
                        numero_activo:'',
                        numero_serie:'',
                        codigo_barra:'',
                        id_color:'',
                        descripcion:'',
                        requiere_activo: this.editedItem.requiere_activo,
                        fk_ubicacion: this.editedItem.id_ubicacion,
                        fk_detalle_compra: parseInt(this.editedItem.fk_detalle_compra),
                        fk_fer_localizacion: parseInt(this.editedItem.id_fer_localizacion),
                        usuario:this.loginDatos.fk_usuario,
                        verificarExisteActivo:false,
                        verificarExisteActivoLista:false,
                        verificarExisteSerie:false,
                        verificarExisteSerieLista:false,
                   });
                    
                }
            
                
            })
               

            
           
        },

        mostrarColor:function(){
            API
            .get('colores')
            .then(respuesta=>this.colores = respuesta.data.data)
        },

        registrarDetalle: function(){
            if (this.$refs.validacion.validate()) {
                this.loader = 'btnRegistrar'
                API
                .post('detalles_articulos', {detalleArticulos:this.detalleArticulos})
                .then(respuesta=>{
                    if (respuesta.data.ok) {
                        this.mensajeAprobado(respuesta.data.mensajeExistoso)
                        this.$router.push({path:'/ubicaciones_de_articulos'});
                    } else if (respuesta.data.ok == false) {
                        this.mensajeErrorDetalle(respuesta.data.mensajeError)
                    }
                })
            }
            
        },

        mensajeAprobado: function (mensajeExistoso) { 
            Swal.fire({ 
                icon: 'success',
                title:'Genial',
                text: mensajeExistoso,
                showConfirmButton: false,
                timer:2000
            })
        },

        mensajeErrorDetalle(mensajeError){
            Swal.fire({
                icon: 'error',
                title: mensajeError,
                confirmButtonColor:'#B71C1C'
            })
        },


        verificarActivoExiste: function (articulo) { 

            if (!articulo.numero_activo) {
               return;
            }

            API
               .post('verificar_si_existe_activo_registrado',{
                   numero_activo: articulo.numero_activo.toUpperCase(),
                   id_detalle_articulo: articulo.id_detalle_articulo
               })
               .then(respuesta => {
                   let resp = respuesta.data.data
                   if (resp) {
                     articulo.verificarExisteActivo = true;
                    this.btnRegistrarDetalle = true
                   } else {
                    articulo.verificarExisteActivo = false;
                    this.btnRegistrarDetalle = false
                   }

                    let activo =this.detalleArticulos.filter(element => element.numero_activo === articulo.numero_activo).length

                    if (activo > 1) {
                    articulo.verificarExisteActivoLista = true
                        this.btnRegistrarDetalle = true
                    } else { 
                        articulo.verificarExisteActivoLista = false
                        this.btnRegistrarDetalle = false
                    }
               })
           
        },

        verificarSerieExiste:function(articulo) {
            if (!articulo.numero_serie) {
                return
            }

            API 
            .post('verificar_si_existe_serie_registrado',{
                numero_serie: articulo.numero_serie.toUpperCase(),
                id_detalle_articulo : articulo.id_detalle_articulo
            })
            .then(respuesta => {
                let resp = respuesta.data.data
                if (resp) {
                    articulo.verificarExisteSerie = true
                    this.btnRegistrarDetalle = true
                } else {
                    articulo.verificarExisteSerie = false
                    this.btnRegistrarDetalle = false
                }

                let cant =this.detalleArticulos.filter(element => element.numero_serie === articulo.numero_serie).length

                if (cant > 1) {
                   articulo.verificarExisteSerieLista = true
                    this.btnRegistrarDetalle = true
                } else {
                    articulo.verificarExisteSerieLista = false
                    this.btnRegistrarDetalle = false
                   console.log(cant);
                
                }


            })

        },

        limpiarDetalle:function(){
           this.$refs.validacion.reset(); 
           this.$refs.validacion.resetValidation();
        }

      
    },
};
</script>
<style>
.my-input input{
  text-transform: uppercase;
}
#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

 #cabeceraTituloDetalle{
    padding: 13px;
    border-left: 15px solid#1A5276;
}

#datosDetalleArticulo{
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
    padding: 2px
}

#cabeceraDatos{
   font-family: "Trebuchet MS", Helvetica, sans-serif;
     
}



#tituloDetalle{
    font-family: Georgia, serif;
    font-size:15px;
}

#cabeceraDetalle{
     border: solid 1px;
     background-color:#ECF0F1 
     
}

</style>