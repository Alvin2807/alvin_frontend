<template>
 <v-app>
   <v-container>
    <v-toolbar class="elevation-0" id="cabeceraTitulo">
      <div>
          <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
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
      <v-toolbar class="elevation-0">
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
                clearable
                class="caption"
                color="#1A5276"  
                placeholder="Buscar"
                append-icon="mdi-magnify"
            >
            </v-text-field>
        </v-col>
      </v-toolbar>
      <v-data-table
        no-data-text="No se encontro resultado para mostrar"
        no-results-text="No se econtro ningún resultado"
        :footer-props="{itemsPerPageText:'Grupos por páginas'}"
        :items-per-page="10"
        :items="grupos"
        :headers="headers"
        :search="search"
        :loading="datos"
        loading-text="Cargando Por favor espere..."
      >
      </v-data-table>
    </v-card-text>
    <v-overlay
      :value="overlay"
      :opacity="opacity"
    >
    <v-progress-circular
        indeterminate
        size="200"
        color="#1A5276"
        width="15"
    >
    </v-progress-circular>
    </v-overlay>

   </v-container>
 </v-app>
</template>
<script>
import {mapState} from 'vuex'
import API from '@/api'
export default {
  name: 'SiFrontendGrupos',

  data() {
    return {
      titulo: -1,
      datos:true,
      search: '',
      overlay:false,
      opacity:0,
      headers:
      [
        {text:'Grupos', value:'descripcion'}
      ],
      grupos:[]

    };
  },

  computed: {
    ...mapState(['rolesUsuarios','loginDatos']),
    formTitulo(){
      return this.titulo === -1 ? 'grupos' : ''
    }
  },

  mounted() {
    this.informacion()
  },

  methods: {
    informacion(){
      const codigo_despacho = localStorage.getItem('codigo_despacho')
      if (!codigo_despacho) {
        this.$router.push({path:'/'})  
      }
      this.loginDatos.codigo_despacho = codigo_despacho
      this.mostrarGrupos()
    },

    async mostrarGrupos(){
      this.datos = true
      const respuesta = await API.get('grupos')
      this.grupos = respuesta.data.data
      this.datos  = false
      return
    },

    salir(){
      this.overlay = true
      setTimeout(() => {
        this.overlay = false
        this.$router.push({path:'/perfil'})
      },3000)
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

.my-input input{
  text-transform: uppercase;
}

#titulo{
  color: #1A5276;
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  font-size: 15px;  
}

#cabeceraModal{
  padding: 1px;
  border-right: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}
</style>