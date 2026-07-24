<template>
    <v-app >
        <v-container>
        <v-card class="elevation-0 caption mt-5">
            <v-toolbar class="elevation-0"  id="cabecera" flat>
                <div>
                    <h3  id="bienvenido">BIENVENIDO {{loginDatos.nombre}} {{loginDatos.apellido}}</h3>
                </div>
            </v-toolbar>
            <v-divider></v-divider>
            <v-card-text class="mt-1">
                <div class="mt-3">
                    <span class="mx-2 font-weight-black">Cédula: {{loginDatos.cedula}}</span>
                </div>
                    
                <div class="mt-3">
                    <span class="mx-2 font-weight-black">Nombre Completo: {{loginDatos.nombre}} {{loginDatos.apellido}}</span>
                </div>

                <div class="mt-3">
                    <span class="mx-2 font-weight-black">Correo: {{loginDatos.correo}}</span>
                </div>

                <div class="mt-3">
                    <span class="mx-2 font-weight-black">Despacho: {{loginDatos.descripcion}}</span>
                </div>

                    <div class="text-left mt-3">
                    <span class="mx-2 font-weight-black text--primary">* Para mayor información, contactar con el Área de Administración y Desarrollo de Sistemas a los teléfonos: 524-2324 / 3502 /3503.</span>
                </div>
            </v-card-text>
        </v-card>  
        </v-container>
    </v-app>
</template>

<script>
import { mapState } from "vuex";
export default {
    data () { 
        return { 
            
        }
    },

    computed: {
        ...mapState(['loginDatos'])
    },


}
</script>

<style>
#bienvenido{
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