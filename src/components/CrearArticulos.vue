<template>
    <v-card class="elevation-0">
        <v-toolbar class="elevation-0" id="cabeceraModal">
            <div class="text-left">
                <h3 id="titulo">{{formTituloDialog.toUpperCase()}}</h3>
            </div>
            <v-spacer></v-spacer>
            <v-btn
                text
                sm
                fab
                @click="cerrarModalArticulo()"
            >
            X
            </v-btn>
        </v-toolbar>
        <v-card-text>
            <v-form ref="validacion">
                <span id="campoObligarorio">Campos obligatorios</span>
                <v-row class="mt-1">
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
                            @change="mostrarModelosArticulos()"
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
                            @change="mostrarSelectSubGrupos()"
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
                        label="Elija una medida *"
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
                            v-model="editedItem.periodo_garantia"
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
                :loading="btnRegistrar"
                @click="registrar()"
            >
                registrar
            </v-btn>
        </v-card-actions>

    </v-card>
    
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
import {mapState} from 'vuex'
export default {
    name: 'CrearArticulos',
    props: {
        ordenArticulo: {
            type: Number,
            default: 0
        },

    },

    data() {
        return {
            titulo: -1,
            loader:null,
            btnRegistrar:false,
            editedItem:{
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
                periodo_garantia:''
            },
            modelos:[],
            marcas:[],
            categorias:[],
            grupos:[],
            subgrupos:[],
            tipoUsos:[],
            unidadM:[],
            numberRule: 
            [
                value => !!value || 'Campo obligatorio.',
                v => v > 0 || 'El valor debe ser mayor a cero'
            ],
            periodoGarantias:[
                {
                    valor:'D',
                    descripcion:'DÍAS'
                },

                {
                    valor:'A',
                    descripcion:'AÑOS'
                },

                {
                    valor:'M',
                    descripcion:'MESES'
                }
            ],

            requiereActivos:[
                {
                    descripcion:'SI',
                    valor:'SI'
                },

                {
                    descripcion:'NO',
                    valor:'NO'
                }
            ],

        };
    },

    computed: {
        ...mapState(['loginDatos']),
        formTituloDialog () {
            return this.titulo === -1 ? 'crear artículo' : ''
        }
    },

    mounted() {
        this.mostrarMarcasArticulos()
        this.mostrarCategoria()
        this.traerTipoUsos()
        this.traerUnidadMedidas()
    },

    watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 1000)

        this.loader = null
      },
    },


    methods: {
        cerrarModalArticulo: function () {
            this.$emit('cerrarModalArticulo');
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },

        mostrarModelosArticulos: function() { 
            if (this.editedItem.fk_marca !==null) {
                API 
                .get('selectModelos/' + this.editedItem.fk_marca)
                .then(respuesta =>this.modelos = respuesta.data.data)
                
            } else { 
                this.modelos = []
            }
        },

        async  mostrarMarcasArticulos () {
            const response = await API .get('marcas')
            this.marcas = response.data.data
            return
        },

        mostrarGruposArticulos: function (id_categoria, limpiar = false) {
            if (!id_categoria) return
                API 
                .get('selectGrupos/' + id_categoria)
                .then(respuesta =>this.grupos = respuesta.data.data)
                if (limpiar) {
                    this.subgrupos = []
                    this.grupos= []
                    return
                }
        },

        mostrarSelectSubGrupos: function() { 
            if (this.editedItem.fk_grupo !==null) {
                API 
                .get('selectSubGrupos/' + this.editedItem.fk_grupo)
                .then(respuesta =>this.subgrupos = respuesta.data.data)
                
            } else { 
                this.editedItem.subgrupo = null
                return
            }
        },   

        async mostrarCategoria () { 
            const respuesta = await API.get('categorias')
            this.categorias = respuesta.data.data
            return
        },

       async traerTipoUsos () { 
           const respuesta = await API.get('mostrarTipoUsos')
           this.tipoUsos = respuesta.data.data
           return
        },

       async traerUnidadMedidas () { 
            const response = await API .get('unidad_de_medidas')
            this.unidadM = response.data.data
            return
        }, 

        registrar:function(){
            if (this.$refs.validacion.validate()) {
               this.loader = 'btnRegistrar' 
               this.editedItem.usuario = this.loginDatos.fk_usuario
               try {
                API
               .post('articulos', this.editedItem)
               .then(respuesta =>{
                   this.mensajeRegistro(respuesta.data.mensaje)
                   if (respuesta.data.ok) {
                       if (this.ordenArticulo == 2) {
                        this.$emit('cerrarModalArticulo');
                        this.$emit('mostrarArticulos');
                        this.limpiar()
                       }
                   } else if (respuesta.data.ok == false) {
                       this.mensajeErrorRegistro(respuesta.data.errorRegistro) || this.mensajeErrorExisteCodigo(respuesta.data.errorCodigo)
                   }
               })
               } catch (error) {
                   if (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Hubo un error consulte con el administrador del sistema',
                        showConfirmButton: false,
                        timer: 1500
                    })
                   }
               }
            }
        },

        mensajeRegistro: function(mensaje) { 
            Swal.fire(
                {
                icon: 'success',
                title: 'Genial!',
                text: mensaje,
                showConfirmButton: false,
                timer: 2000
            }
            )
        },

        mensajeErrorRegistro: function (errorRegistro) { 
            Swal.fire({
                icon: 'error',
                title: errorRegistro,
                showConfirmButton: false,
                timer: 1500
            })
        },

        mensajeErrorExisteCodigo: function (errorCodigo) { 
            Swal.fire({
                icon: 'error',
                title: errorCodigo,
                showConfirmButton: false,
                timer: 1500
            })
        },
        
        limpiar:function(){
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },
    },
};
</script>
<style>
#titulo{
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  color: #1A5276;
  font-size: 15px;  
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

.my-input input{
  text-transform: uppercase;
}

</style>