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
                @click="cerrarModalProveedor()"
            >
            X
            </v-btn>
        </v-toolbar>
        <v-card-text>
            <v-form ref="validacion">
                <v-row class="mt-3">
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.codigo_proveedor"
                            type="text"
                            color="#1A5276"
                            maxlength="25"
                            label="Código proveedor*"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                            :rules="$rules.required"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="10"
                    >
                        <v-text-field
                            v-model="editedItem.nombre"
                            type="text"
                            color="#1A5276"
                            maxlength="100"
                            label="Nombre del proveedor*"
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
                        <v-text-field
                            v-model="editedItem.telefono1"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Teléfono 1"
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
                        <v-text-field
                            v-model="editedItem.telefono2"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Teléfono 2"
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
                        <v-text-field
                            v-model="editedItem.celular"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Celular"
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
                        <v-text-field
                            v-model="editedItem.fax"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Fax"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="4"
                    >
                        <v-text-field
                            v-model="editedItem.contacto"
                            type="text"
                            color="#1A5276"
                            maxlength="50"
                            label="Nombre de contacto"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="3"
                    >
                        <v-text-field
                            v-model="editedItem.ruc"
                            type="text"
                            color="#1A5276"
                            maxlength="30"
                            label="N° de Ruc/cédula"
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
                        <v-text-field
                            v-model="editedItem.dv"
                            type="text"
                            color="#1A5276"
                            maxlength="2"
                            label="DV"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="3"
                    >
                        <v-text-field
                            v-model="editedItem.apartado"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Apartado postal"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="4"
                    >
                        <v-text-field
                            v-model="editedItem.email"
                            type="text"
                            color="#1A5276"
                            maxlength="80"
                            label="Correo electronico"
                            class="caption correo"
                            dense
                            autocomplete="off"
                            :rules="editedItem.email !== null && editedItem.email !== '' ? reglaEmail: []"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                    >
                        <v-text-field
                            v-model="editedItem.pagina_web"
                            type="text"
                            color="#1A5276"
                            maxlength="80"
                            label="Página web"
                            class="caption web"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                    >
                        <v-text-field
                            v-model="editedItem.direccion"
                            type="text"
                            color="#1A5276"
                            maxlength="100"
                            label="Dirección"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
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
    name: 'CrearProveedores',
    props: {
        tipo: {
            type: Number,
            default: 0
        }
    },


    data() {
        return {
            titulo: -1,
            loader:null,
            btnRegistrar:false,
            editedItem:{
                codigo_proveedor: '',
                nombre:'',
                email:'',
                telefono1:'',
                telefono2:'',
                celular:'',
                fax:'',
                contacto:'',
                ruc:'',
                dv:'',
                apartado:'',
                usuario:''
            },

            reglaEmail: 
            [
                v => /.+@.+\..+/.test(v) || 'El correo electronico es inválido',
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
        ...mapState(['loginDatos']),
        formTituloDialog() {
            return this.titulo === -1 ? 'crear proveedor' : ''
        }
    },

    mounted() {
        
    },

    methods: {
        cerrarModalProveedor: function () { 
            this.$emit('cerrarModalProveedor');
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },

        registrar:function(){
            if (this.$refs.validacion.validate()) {
                this.loader = 'btnRegistrar'
                this.editedItem.usuario = this.loginDatos.fk_usuario
               API
               .post('proveedores', this.editedItem)
               .then(respuesta=>{
                    if (respuesta.data.ok) {
                        this.mensajeRegistro(respuesta.data.mensaje) 
                        if (this.tipo === 2) {
                            this.$emit('cerrarModalProveedor');
                            this.$emit('mostrarProveedor');
                            this.$emit('mostrarProveedores');
                            this.limpiar()
                        }
                    } else if (respuesta.data.ok == false) {
                        this.mensajeErrorRegistro(respuesta.data.error);
                    }
               })
            }
        },

        limpiar:function(){
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },

        mensajeRegistro: function(mensaje) { 
            Swal.fire(
                {
                icon: 'success',
                title: 'Genial!',
                text: mensaje,
                showConfirmButton: false,
                timer: 1500
            }
            )
        },

        mensajeErrorRegistro: function (error) { 
            Swal.fire({
                icon: 'error',
                title: error,
                showConfirmButton: false,
                timer: 1500
            })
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

.my-input input{
  text-transform: uppercase;
  font-size: 12px;
}

#cabeceraModal{
  padding: 1px;
  border-right: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}
</style>