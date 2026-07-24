<template>
 <v-app>
  <v-navigation-drawer
      v-model="drawer"
      app
      class="elevation-0"
      color="grey lighten-5"
    >
      <!--  -->
    <v-list-item two-line>
        <v-list-item-avatar size="60">
        <v-icon size="70">account_circle</v-icon>
        </v-list-item-avatar>
        <v-list-item-content>
          <v-list-item-title class="caption">
        <!--Usuario-->
            {{loginDatos.nombre}}   
            <v-list-item-subtitle>
            {{loginDatos.apellido}}
            </v-list-item-subtitle>
          </v-list-item-title>
        </v-list-item-content>
    </v-list-item>
    <v-divider></v-divider>

    <v-list-item
          v-for="item in inicio"
          :key="item.title"
          link
          :to="item.path"
          color="#1A5276"
        >
        <v-list-item-icon>
              <v-icon  color="#1B4F72">{{ item.icon }}</v-icon>
            </v-list-item-icon>

            <v-list-item-content color="#1B4F72">
              <v-list-item-title color="#1B4F72">{{ item.title }}</v-list-item-title>
            </v-list-item-content>
        </v-list-item>
    

    <v-list>
      <v-list-group
        v-for="item in items"
        :key="item.title"
        v-model="item.active"
        :prepend-icon="item.action"
        no-action
        color="#1A5276"
        v-show="(item.roles && permisoDesactivar.rol === rolesUsuarios.usuarioRol1) || !item.roles"
      >
     
        <template v-slot:activator>
          <v-list-item-content>
             <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </template>
        

        <v-list-item
          v-for="child in item.items"
          :key="child.title"
          color="#1A5276"
          link
          :to="child.path"
        >
          <v-list-item-content>
            <v-list-item-title>{{ child.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-group>
      <v-list-item
        v-for="item in manual"
        :key="item.title"
        link
        :to="item.path"
        color="#1A5276"
      >
      <v-list-item-icon>
            <v-icon  color="#1B4F72">{{ item.icon }}</v-icon>
          </v-list-item-icon>

          <v-list-item-content color="#1B4F72">
            <v-list-item-title color="#1B4F72">{{ item.title }}</v-list-item-title>
          </v-list-item-content>
      </v-list-item>

    <v-list-item
      v-for="item in proveedor"
      :key="item.title"
      link
      :to="item.path"
      color="#1A5276"
    >
    <v-list-item-icon>
          <v-icon  color="#1B4F72">{{ item.icon }}</v-icon>
        </v-list-item-icon>

        <v-list-item-content color="#1B4F72">
          <v-list-item-title color="#1B4F72">{{ item.title }}</v-list-item-title>
        </v-list-item-content>
    </v-list-item>
    </v-list>
  </v-navigation-drawer>
  <v-app-bar app color="#1A5276" height="70px" dark class="elevation-0">
     <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
    
      <v-spacer></v-spacer>
      <v-toolbar-title>
        <img  class="mr-3" height="50" :src="require('../assets/ministerio.png')"/>
        <span id="tituloSistema">Sistema Inventario de Control e Insumos</span>
        <img  class="mx-3" height="50" :src="require('../assets/sistema.png')"/>
      </v-toolbar-title>
      <v-spacer></v-spacer>
        <v-tab>
        <v-badge
         :content="contarSolicitudes"
         color="red"
         v-if="contarSolicitudes > 0"
        >
        <div class="text-center">
          <v-menu
            v-model="menu"
            :close-on-content-click="false"
            :nudge-width="200"
            offset-y
          >
            <template v-slot:activator="{ on, attrs }">
              <v-icon
                v-bind="attrs"
                v-on="on"
              >
              notifications
              </v-icon>
            </template>
            <v-card>
              <v-list>
                <v-list-item>
                  <v-list-item-content>
                    <v-list-item-title>Solicitudes</v-list-item-title>
                    <v-list-item-subtitle>Pendientes</v-list-item-subtitle>
                  </v-list-item-content>
                </v-list-item>
              </v-list>

              <v-divider></v-divider>

              <v-list>
                <v-list-item v-if="pendientes > 0">
                  <v-list-item-title link> 
                    <v-btn
                      text
                      class="elevation-0"
                      id="textoCompra"
                      @click="verificarNotificacion()"
                    > 
                     <span class="red--text">({{pendientes}}) </span>Solicitud de Compra
                   </v-btn>
                   </v-list-item-title>
                </v-list-item>

                <v-list-item v-if="frAriculos > 0">
                  <v-list-item-title> 
                    <v-btn
                        text
                        class="elevation-0"
                        id="textoCompra"
                        @click="verificarNotificacionFR()"
                      > 
                      <span class="red--text">({{frAriculos}}) </span>Solicitud de FR
                    </v-btn>

                  </v-list-item-title>
                </v-list-item>

                <v-list-item v-if="movimientos > 0">
                  <v-list-item-title> 
                    <v-btn
                        text
                        class="elevation-0"
                        id="textoCompra"
                        @click="verificarNotificacionTraspaso()"
                      > 
                      <span class="red--text">({{movimientos}}) </span>Solicitud  de traspaso
                    </v-btn>

                  </v-list-item-title>
                </v-list-item>
              </v-list>
              <v-card-actions>
                <v-spacer></v-spacer>
              </v-card-actions>
            </v-card>
          </v-menu>
        </div>
        </v-badge>
      </v-tab>
        <v-menu
          v-model="menu1"
          :close-on-content-click="false"
          :nudge-width="200"
          offset-y
        >
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              color="#1A5276"
              text
              class="font-weight-bold white--text"
              v-bind="attrs"
              v-on="on"
              dark
            >
            <span id="usuarioPerfil">{{loginDatos.nombre}} {{loginDatos.apellido}}</span>
            </v-btn>
          </template>

          <v-card>
            <v-list>
              <v-list-item>
                <v-list-item-avatar>
                  <v-icon size="50px" color="teal">account_circle</v-icon>
                </v-list-item-avatar>

                <v-list-item-content>
                  <v-list-item-title>{{loginDatos.nombre}} {{loginDatos.apellido}}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
            </v-list>

            <v-divider></v-divider>

            <v-list>
              <v-list-item>
                <v-list-item-action>
                  <v-btn
                    text
                    color="#1A5276"
                    @click="verMiPerfil()"
                  >
                   <v-icon class="mx-1">person</v-icon> mí perfil
                  </v-btn>
                </v-list-item-action>
              </v-list-item>

              <v-list-item>
                <v-list-item-action>
                  <v-btn
                    text
                    color="#1A5276"
                  >
                  <v-icon class="mx-1">inventory</v-icon> mí inventario
                  </v-btn>
                  
                </v-list-item-action>
              </v-list-item>
            </v-list>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                color="red"
                text
                @click="cerrarSession()"
              >
              <v-icon class="mx1">not_interested</v-icon> cerrar sesion
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-menu>
  </v-app-bar>
  
      <router-view/>

  <v-overlay :value="overlay" :opacity="opacity">
    <v-progress-circular
      indeterminate  
      size="200"
      color="#1A5276"
      width="15"
    >
    <h3>Cerando sesion...</h3>
    </v-progress-circular>
  </v-overlay>

  <v-overlay :value="overlay1" :opacity="opacity1">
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
import {mapState, mapMutations, mapActions} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
  name: 'SiFrontendSistemaBasico',

  data() {
    return {
      drawer: null,
      fav: true,
      menu: false,
      message: false,
      hints: true,
      overlay:false,
      opacity:0,
      overlay1:false,
      opacity1:0,
      fav1: true,
      menu1: false,
      message1: false,
      hints1: true,
      items: [
        {
          action: 'shopping_cart',
          items: 
          [
            {title: 'Orden de Compra', path:'/orden-de-compra',},
            {title:'Caja Menuda', path:'/caja-menuda'},
            {title: 'Solicitudes', path:'/mis_solicitudes'},
          ],
          title: 'Solicitud',
          roles: 1,
        },
        {
          action: 'article',
          active: false,
          items: 
          [
          { title: 'Artículos',path:'/articulos', },
            {title: 'Ubicaciones', path:'/ubicaciones'},
            {title:'Artículos en almacén', path:'/articulos-en-almacen'}
          ],
          title: 'Artículos',
        },
        {
          action: 'grid_view',
          items: 
          [
            {title: 'Marcas', path:'/marcas' },
            {title: 'Modelos', path:'/modelos' },
            {title:'Categorías', path:'/categorias'},
            {title: 'Grupos', path:'/grupos'},
            {title: 'SubGrupos', path:'/subgrupos' },
            {title: 'Colores',path:'/colores' },
            {title: 'Unidad de Medida', path:'/unidades-de-medidas' },
            {title: 'Porcentajes', path:'/porcentajes'},
            {title: 'Depositos', path:'/depositos' },
            {title: 'Localizaciones', path:'/localizaciones' },
          ],
          title: 'Parametros',
        },
        {
          action: 'list_alt',
          items: 
          [
            { title: 'Crear FR', path:'/CrearFR'},
            {title: 'Historial de FR', path:'/historial-de-fr'},
          ],
          title: 'FR',
        },
       
        {
          action: 'receipt_long',
          active: false,
          items: [
            {title: 'Traspaso de salida', path:'/traspaso_de_salida' },
            {title: 'Traspaso de Entrada', path:'/traspaso_de_entrada' },
            {title: 'Nota de Entrega', path:'/nota_de_entrega' },
          ],
          title: 'Traspasos',
          roles: 1,
        },

        
      ],

      manual:[
        { title:'Manual de uso', icon:'menu_book', path:'/manual'}
      ],

      inicio:[
        { title:'Inicio', icon:'home', path:'/inicio'}
      ],

      proveedor:[
        { title:'Proveedores', icon:'groups', path:'/proveedores', roles: 1}
      ],

    };
  },

  computed: {
    ...mapState(['pendientes']),
    ...mapState(['loginDatos']),
    ...mapState(['rolesUsuarios']),
    ...mapState(['solicitudCaja']),
    ...mapState('FR',['frAriculos']),
    ...mapState('Traspaso',['movimientos']),
    permisoDesactivar () { 
      return this.loginDatos
          
    },

    contarSolicitudes () {
      return this.pendientes + this.frAriculos + this.movimientos
    }
  },

  mounted() {
    this.mostrarPerilLogin()
  },

  methods: {
    ...mapActions(['mostrarSolicitudPendientes']),
    ...mapActions(['mostrarSolicitud']),
    ...mapActions('FR', ['mostrarArticulosFR']),
    ...mapMutations(['mostrarDetallesLogin']),
    ...mapActions('Traspaso',['mostrarTraspasoMovimientosPendientes']),
   

    mostrarPerilLogin: function () { 
        const detallesLogin = localStorage.getItem('usuario');
        this.mostrarDetallesLogin(JSON.parse(detallesLogin))
        this.mostrarSolicitudPendientes();
        this.mostrarTraspasoMovimientosPendientes();
        this.mostrarArticulosFR();
      },

    cerrarSession: function () { 
      this.menu  = false
      this.menu1 = false
      Swal.fire({ 
          title:'¿Estas seguro en cerrar sesión?',
          icon:'question',
          showCancelButton: true,
          confirmButtonColor: '#4CAF50',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Sí',
          cancelButtonText: 'No',
        }).then((result) => {
          if (result.isConfirmed) {
            this.overlay = true
            setTimeout(() => {
              this.overlay = false
              this.$router.push({path:'/'})
              this.loginDatos.apellido = ''
              this.loginDatos.cedula = ''
              this.loginDatos.codigo_despacho = ''
              this.loginDatos.correo = ''
              this.loginDatos.descripcion = ''
              this.loginDatos.fk_usuario = ''
              this.loginDatos.nombre = ''
              this.loginDatos.password = ''
              this.loginDatos.rol = ''
            }, 
              3000
            )
            
          }
      })
     
      
    },

    verificarNotificacion: function () { 
        this.menu = false
        if (this.$route.name !== 'navbar')
        if (this.pendientes === 0) {
          Swal.fire({
            icon: 'info',
            title: 'No hay solicitudes de orden de compra pendientes',
            showConfirmButton:false,
            timer: 1000
          })
          
        } else { 
          this.overlay1 = true
          setTimeout(() => {
            this.overlay1 = false
            this.$router.push("/solicitudes").catch(()=>{});
          }, 
            3000
          )
          
        }
      },

    verMiPerfil:function(){
      this.menu = false
      this.menu1 = false
      if (this.$route.name !== 'navbar')
      this.overlay1 = true
      setTimeout(() => {
        this.overlay1 = false
       
        this.$router.push({path:'/perfil'})
      }, 
        3000
      )
        
      
    },

    verificarNotificacionTraspaso:function(){
      if (this.$route.name !== 'navbar')
        if (this.movimientos === 0) {
          Swal.fire({
            icon: 'info',
            title: 'No hay solicitudes de traspaso pendientes',
            showConfirmButton:false,
            timer: 1000
          })
          
        } else { 
          this.overlay1 = true
          setTimeout(() => {
            this.overlay1 = false
            this.$router.push("/listado_de_traspaso").catch(()=>{});
            this.menu = false
          }, 
            3000
          )
        
        }
    },

    verificarNotificacionFR: function () { 
        if (this.$route.name !== 'navbar')
          if (this.frAriculos === 0) {
            Swal.fire({
              icon: 'info',
              title: 'No hay solicitudes de FR pendientes',
              confirmButtonColor:'#1976D2'
            })
            
          } else { 
            this.overlay1 = true
            setTimeout(() => {
              this.overlay1 = false
              this.$router.push("/solcitudes-de-fr-pendientes").catch(()=>{});
              this.menu = false
            }, 
              3000
            )
           
          }
    }

  },
};
</script>

<style>
#tituloSistema{
  font-family: "Trebuchet MS", Helvetica, sans-serif;
}

#usuarioPerfil{
   font-family: "Trebuchet MS", Helvetica, sans-serif;
   font-size: 15px;
}
</style>