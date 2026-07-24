<template>
    <v-app style="background:#D5DBDB;">
        <v-container>
            <v-alert 
                dense
                type="info"
                v-if="buscando"
            >
                Buscando...
            </v-alert>
        
            <v-alert 
                dense
                type="error"
                v-if="!buscando && mensaje"
            >
            No se puede crear un <strong>movimiento</strong>, porque no existe ninguna<strong> ubicación con stock.</strong>
            </v-alert>
            <v-card class="elevation-0 mt-5">
                <v-toolbar class="elevation-0" id="cabeceraTituloMovimiento">
                    <div>
                        <h3 id="tituloMovimiento">{{titulo.toUpperCase()}}</h3>
                    </div>
                    <v-spacer></v-spacer>
                    <v-btn 
                        color="#1A5276"
                        text
                        outlined
                        class="elevation-0"
                        :loading="btnRegistrarCargando"
                        @click="registrar()"
                    >
                        registrar
                    </v-btn>
                </v-toolbar>
                <v-divider></v-divider>
                <v-card-text>
                <v-stepper
                    v-model="formulario"
                    class="elevation-0"
                    vertical
                >
                    <v-stepper-step
                    :complete="formulario > 1"
                    step="1"
                    color="#1A5276"
                    >
                     <h3 id="datosMovimiento">Datos Generales</h3>
                    </v-stepper-step>

                    <v-stepper-content step="1">
                        
                    <v-card
                        class="elevation-0"
                    >
                    <v-radio-group
                    v-model="editedItem.tipo_movimiento"
                    mandatory
                
                    >
                    <v-radio
                        label="Nota de salida"
                        value="NTS"
                        color="#1A5276"
                        @click="elegirNotaSalida()"
                     
                    >
                    </v-radio>
                    <v-radio
                        label="Nota de entrada"
                        value="NTE"
                        color="#1A5276"
                        @click="elegirNotaEntrada()"
                    >
                    </v-radio>
                    </v-radio-group>
                        <v-card-text>
                            <span id="campoObligarorio">Campos Obligarorios*</span>
                            <v-form ref="validarDatosGenerales">
                                <v-row class="mt-3">
                                    <v-col 
                                        cols="12"
                                        sm="3"
                                    >
                                    <v-text-field
                                        v-model="editedItem.no_nota"
                                        label="Número de nota*"
                                        color="#1A5276"
                                        autocomplete="off"
                                        class="caption my-input"
                                        dense
                                        maxlength="20"
                                        :counter="20"
                                        :rules="$rules.required"
                                    >
                                    </v-text-field>
                                    </v-col>

                                    <v-col
                                        cols="12"
                                        sm="3"
                                    >
                                    <v-menu
                                        v-model="menuFechaNota"
                                        :close-on-content-click="false"
                                        :nudge-left="90"
                                        transition="fab-transition"
                                        offset-y
                                        min-width="auto"
                                    >
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-text-field
                                        v-model="fecha_nota"
                                        label="Fecha de nota*"
                                        prepend-inner-icon="mdi-calendar"
                                        readonly
                                        v-bind="attrs"
                                        v-on="on"
                                        color="#1A5276"
                                        class="caption my-input"
                                        dense
                                        :rules="$rules.required"
                                        ></v-text-field>
                                    </template>
                                    <v-date-picker
                                        v-model="editedItem.fecha_nota"
                                        @input="menuFechaNota = false +  desabilitar()"
                                        color="#1A5276"
                                        locale="es"
                                        class="caption my-input"  
                                        :max="nowDate"
                                        :min="editedItem.fecha_entrega"
                                    ></v-date-picker>
                                    </v-menu>
                                    </v-col>

                                    <v-col
                                        cols="12"
                                        sm="3"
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
                                        :rules="$rules.required"
                                        :disabled="desabilitarFecha"
                                        ></v-text-field>
                                    </template>
                                    <v-date-picker
                                        v-model="editedItem.fecha_entrega"
                                        @input="menuFechaEntrega = false"
                                        color="#1A5276"
                                        locale="es"
                                        class="caption my-input"  
                                        :min="editedItem.fecha_nota"
                                        :max="nowDate"
                                    >
                                    </v-date-picker>
                                    </v-menu>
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
                                        sm="3"
                                    >
                                    <v-autocomplete
                                        v-model="editedItem.entregado_por"
                                        label="Entregado por*"
                                        color="#1A5276"
                                        autocomplete="off"
                                        class="caption my-input"
                                        dense
                                        no-data-text="No hay datos disponibles"
                                        :items="empleados"
                                        item-text="nombre_empleado"
                                        item-value="nombre_empleado"
                                        :rules="$rules.required"
                                    >
                                    </v-autocomplete>
                                    </v-col>

                                    <v-col 
                                        cols="12"
                                        sm="3"
                                    >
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

                                    <v-col 
                                        cols="12"
                                        sm="3"
                                    >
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

                                    <v-col 
                                        cols="12"
                                        sm="3"
                                    >
                                        <v-autocomplete
                                            v-model="editedItem.uibp_origen"
                                            label="Bienes Patrimoniales de origen"
                                            color="#1A5276"
                                            autocomplete="off"
                                            class="caption my-input"
                                            dense
                                            no-data-text="No hay datos disponibles"
                                            :items="empleadosBienes"
                                            item-text="trim(nombre_empleado)"
                                            item-value="nombre_empleado"
                                        >
                                        </v-autocomplete>
                                    </v-col>

                                    <v-col 
                                        cols="12"
                                        sm="3"
                                    >
                                        <v-autocomplete
                                            v-model="editedItem.uibp_destino"
                                            label="Bienes Patrimoniales de destino"
                                            color="#1A5276"
                                            autocomplete="off"
                                            class="caption my-input"
                                            dense
                                            no-data-text="No hay datos disponibles"
                                            :items="empleadosBienes"
                                            item-text="trim(nombre_empleado)"
                                            item-value="nombre_empleado"
                                        >
                                        </v-autocomplete>
                                    </v-col>
                                    <v-col
                                        cols="12"
                                        sm="12"
                                    >
                                    <v-textarea
                                        v-model="editedItem.observacion"
                                        name="input-7-1"
                                        label="Observación"
                                        class="caption my-input"
                                        color="#1A5276"
                                        hint="La observación solo puede ser menos de 300 caracteres."
                                        no-resize
                                        rows="2"
                                        dense
                                        :counter="300"
                                        maxlength="300"
                                        autocomplete="off"
                                    ></v-textarea>
                                    </v-col>

                                </v-row>

                            </v-form>
                        </v-card-text>
                    </v-card>
                    <v-btn
                        color="#1A5276"
                        class="elevation-0 white--text"
                        :disabled="btSiguiente"
                        @click="btnSiguiente()"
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
                     <h3 id="datosMovimiento">Detalles</h3>
                    </v-stepper-step>

                    <v-stepper-content step="2">
                    <v-card
                        class="elevation-0"
                    >
                        <v-card-text>
                            <v-form ref="validarDetalle">
                                <v-toolbar class="elevation-0">
                                    <div>
                                        <h3 class="text-md-body-1 font-weight-medium">Artículos a Transferir</h3>
                                    </div>
                                </v-toolbar> 
                                <div
                                    v-for="(articulo, index) in editedItem.articulosMovimiento" :key="index + articulo"
                                >
                                    <v-toolbar class="mt-2 elevation-1" style="border-bottom:1px solid black">
                                        <h3 class="mt-3 red--black">N° {{articulo.no_item}}</h3>
                                    </v-toolbar>
                                    <v-container>
                                        <v-row class="mt-3 font-weight-medium">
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
                                            <span class="mx-3">Localización de origen
                                                <p>{{articulo.localizacion}}</p>
                                            </span>
                                            <v-col
                                                cols="12"
                                                sm="3"
                                            >
                                            <v-autocomplete
                                                v-model="articulo.fk_localizacion_destino"
                                                color="#1A5276"
                                                label="Localización de destino"
                                                autocomplete="off"
                                                class="caption my-input"
                                                dense
                                                no-data-text="No hay datos disponibles"
                                                :items="localizaciones_destino"
                                                item-disabled="disable"
                                                item-text="localizacion"
                                                item-value="id_localizacion"
                                                :rules="$rules.required"
                                            >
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
                                                    :max="articulo.cantidad_pendiente_en_movimiento"
                                                    :rules="numberRule"
                                                    :disabled="articulo.cantidadDisabled"
                                                    @input="verificarCantidadMovimiento(index)"
                                                >
                                                </v-text-field>
                                            </v-col>
                                            <v-alert
                                                v-if="articulo.alert"
                                                text
                                                dense
                                                type="error"
                                                class="mx-5"
                                            >
                                            La cantidad no debe ser mayor de {{articulo.cantidad_pendiente_en_movimiento}}
                                            </v-alert>
                                            <v-col
                                                cols="12"
                                                sm="12"
                                            >
                                            <v-textarea
                                                v-model="articulo.observaciones"
                                                name="input-7-1"
                                                label="Observación"
                                                class="caption my-input mt-3"
                                                color="#1A5276"
                                                hint="La observación solo puede ser menos de 200 caracteres."
                                                no-resize
                                                rows="2"
                                                dense
                                                :counter="200"
                                                maxlength="200"
                                                autocomplete="off"
                                            ></v-textarea>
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
                                                            @click="quitarArticulo(index)"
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
                            <v-toolbar class="elevation-0 mt-5">
                            <v-btn
                                color="#1A5276"
                                class="white--text"
                                @click="formulario = 1"
                            > 
                            <v-icon>skip_previous</v-icon>
                            atras
                            </v-btn>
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
                                        clearable
                                        placeholder="Buscar"
                                        append-icon="mdi-magnify"
                                    >
                                    </v-text-field>
                                </v-col>
                            </v-toolbar>

                            <v-data-table
                                loading-text="Cargando por favor espere..."
                                class="mt-3 elevation-0"
                                no-data-text="No hay artículo para mostrar"
                                :footer-props="{itemsPerPageText: 'artículo por páginas'}"
                                no-results-text="No se econtro ningún resultado"
                                :items-per-page="5"
                                :headers="headers"
                                :items="desserts"
                                :search="search"
                                :loading="datos"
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

                        </v-card-text>
                    </v-card>
                   
                  
                    </v-stepper-content>
                </v-stepper>
                </v-card-text>
               <!--  <v-card-text>
                    <v-radio-group
                        v-model="editedItem.tipo_movimiento"
                        mandatory
                    >
                    <v-radio
                        label="Nota de salida"
                        value="NTS"
                        color="#1A5276"
                    ></v-radio>
                    <v-radio
                        label="Nota de entrada"
                        value="NTE"
                        color="#1A5276"
                    ></v-radio>
                    </v-radio-group>
                     <span id="campoObligarorio">Campos Obligarorios*</span>
                     <v-form ref="validarDatosGenerales">
                        <v-row class="mt-3">
                            <v-col 
                                cols="12"
                                sm="3"
                            >
                            <v-text-field
                                v-model="editedItem.no_nota"
                                label="Número de nota*"
                                color="#1A5276"
                                autocomplete="off"
                                class="caption my-input"
                                dense
                                maxlength="20"
                                :counter="20"
                                :rules="$rules.required"
                            >
                            </v-text-field>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="3"
                            >
                            <v-menu
                                v-model="menuFechaNota"
                                :close-on-content-click="false"
                                :nudge-left="90"
                                transition="fab-transition"
                                offset-y
                                min-width="auto"
                            >
                            <template v-slot:activator="{ on, attrs }">
                                <v-text-field
                                v-model="fecha_nota"
                                label="Fecha de nota*"
                                prepend-inner-icon="mdi-calendar"
                                readonly
                                v-bind="attrs"
                                v-on="on"
                                color="#1A5276"
                                class="caption my-input"
                                dense
                                :rules="$rules.required"
                                ></v-text-field>
                            </template>
                            <v-date-picker
                                v-model="editedItem.fecha_nota"
                                @input="menuFechaNota = false +  desabilitar()"
                                color="#1A5276"
                                locale="es"
                                class="caption my-input"  
                                :max="nowDate"
                                :min="editedItem.fecha_entrega"
                            ></v-date-picker>
                            </v-menu>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="3"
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
                                :rules="$rules.required"
                                :disabled="desabilitarFecha"
                                ></v-text-field>
                            </template>
                            <v-date-picker
                                v-model="editedItem.fecha_entrega"
                                @input="menuFechaEntrega = false"
                                color="#1A5276"
                                locale="es"
                                class="caption my-input"  
                                :min="editedItem.fecha_nota"
                                :max="nowDate"
                            ></v-date-picker>
                            </v-menu>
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
                                sm="3"
                            >
                            <v-autocomplete
                                v-model="editedItem.entregado_por"
                                label="Entregado por*"
                                color="#1A5276"
                                autocomplete="off"
                                class="caption my-input"
                                dense
                                no-data-text="No hay datos disponibles"
                                :items="empleados"
                                item-text="nombre_empleado"
                                item-value="nombre_empleado"
                                :rules="$rules.required"
                            >
                            </v-autocomplete>
                            </v-col>

                            <v-col 
                                cols="12"
                                sm="3"
                            >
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

                            <v-col 
                                cols="12"
                                sm="3"
                            >
                            <v-autocomplete
                                v-model="editedItem.aprobado_por"
                                label="Aprobado por"
                                color="#1A5276"
                                autocomplete="off"
                                class="caption my-input"
                                dense
                                no-data-text="No hay datos disponibles"
                                :items="empleadosAprobado"
                                item-text="nombre_empleado"
                                item-value="nombre_empleado"
                            >
                            </v-autocomplete>
                            </v-col>

                        </v-row>

                     </v-form>

                </v-card-text> -->
            </v-card>
        </v-container>
        <v-overlay 
            :value="overlay" 
            :opacity="opacity"
        >
        <v-progress-circular
            indeterminate
            size="200"
            color="#1A5276"
            dark
            width="15"
        >
        </v-progress-circular>
        </v-overlay>

        <v-dialog 
            v-model="dialogArticulosDetalle"
            transition="fab-transition"
            max-width="1200px"
            persistent
       >
        <v-card>
            <v-toolbar class="elevation-0">
                <div class="text-left">
                    <h3 id="tituloMovimiento">Detalle de artículo</h3>
                </div>
                <v-spacer></v-spacer>
                <v-btn
                    text
                    outlined
                    sm
                    @click="cerrarModal()"
                >
                    cerrar
                </v-btn>
            </v-toolbar>
          
            <v-divider></v-divider>
            <v-card-text>
                <v-toolbar class="elevation-0 mt-5">
                <v-spacer></v-spacer>
                    <v-col
                        cols="3"
                        sm="3"
                    >
                        <v-text-field
                            v-model="buscarArticulo"
                            label="Buscar"
                            single-line
                            dense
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
                    loading-text="Cargando por favor espere..."
                >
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
            <v-card-actions>
            <v-spacer></v-spacer>
            <v-switch
                color="blue darken-4"
                v-model="elegirTodoDetalle"
                :label="`Elegir todo`"
                v-if="btnElegirTodo"
                @click="elegirTodoPorDetalle()"
            >
            </v-switch>
            </v-card-actions>
        </v-card>
       </v-dialog>
    </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
import {mapActions} from 'vuex'
export default {
    name: 'SiFrontendNotaEntrega',

    data() {
        return {
            editeTitulo:-1,
            formulario:1,
            elegirTodoDetalle:false,
            btSiguiente:false,
            btnElegirTodo:false,
            overlay:false,
            opacity:0,
            search:'',
            elegirTodoDetalle:false,
            buscarArticulo:'',
            datos:true,
            loader:null,
            modalFechaNota: false,
            menuFechaNota: false,
            desabilitarFecha: true,
            menuFechaEntrega:false,
            btnRegistrarCargando:false,
            dialogArticulosDetalle:false,
            mensaje: false,
            buscando: true,
            datosDetalle:true,
            verificarCantidad:'',
            nowDate: new Date().toISOString().slice(0,10),
            date: new Date(), 
            editedItem:{
                tipo_movimiento:'',
                no_nota:'',
                fecha_entrega:null,
                fecha_nota:null,
                solicitado_por:'',
                entregado_por:'',
                recibido_por:'',
                aprobado_por:'',
                uibp_destino:'',
                uibp_origen:'',
                observacion:'',
                usuario:'',
                articulosMovimiento:[
                    {
                        fk_localizacion:'',
                        localizacion:'',
                        codigo:'',
                        descripcion:'',
                        cantidad_detalle:'',
                        marca:'',
                        modelo:'',
                        cantidad:'',
                        deposito_origen:'',
                        cantidad_stock:'',
                        no_item:1,
                        id_detalle_articulo:'',
                        alert:false,
                        id_ubicacion:'',
                        deposito_destino:'',
                        localizacion_destino:'',
                        fk_localizacion_destino:'',
                        numero_activo:'',
                        numero_serie:'',
                        observaciones:'',
                        despacho_destino:'',
                        cantidadDisabled:false,
                        cantidad_en_movimiento:'',
                        cantidad_pendiente_en_movimiento:'',
                    
                    }
                 ]
            },
            empleados:[],
            empleadosBienes:[],
            desserts: [],
            detallesArticulos:[],
            localizaciones_destino:[],
            headers:
                [
                    {text:'Localización de origen', value:'localizacion'},
                    {text:'Deposito', value:'deposito'},
                    {text:'Código', value:'codigo'},
                    {text:'Articulo', value:'descripcion'},
                    {text:'Marca',value:'marca'},
                    {text:'Modelo',value:'modelo'},
                    {text:'¿Tiene detalle?', value:'detalle'},
                    {text:'Stock', value:'cantidad_stock'},
                    {text:'En movimiento', value:'cantidad_en_movimiento'},
                    { text: 'Acciones', value: 'actions'},
                ],
            numberRule: 
                [
                    value => !!value || 'Campo obligatorio.',
                    v => v > 0 || 'El valor debe ser mayor a cero'
                ],
            camposDetalle:
                [
                    {text:'Código', value:'codigo'},
                    {text:'Artículo', value:'descripcion'},
                    {text:'Localización', value:'localizacion'},
                    {text:'Número activo', value:'numero_activo'},
                    {text:'Número de serie', value:'numero_serie'},
                    {text:'Color', value:'color'},
                    {text: 'Elegir', value: 'acciones', sortable: false},

                ],
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        titulo() {
            return this.editeTitulo === -1 ? 'registrar nota de entrega'  : ''
        },

        fecha_nota: {
            get() {
                return this.formatoFechaNota(this.editedItem.fecha_nota)
            },
            set() {
                this.editedItem.fecha_nota = null
            }
        },

        fecha_entrega: {
            get() {
                return this.formatoFechaEntrega(this.editedItem.fecha_entrega)
            },
            set() {
                this.editedItem.fecha_entrega = null
            }
        },

        cantArrayArticulo () {
            return this.editedItem.articulosMovimiento.length
        },
    },

    watch: {
        loader () {
            const l = this.loader
            this[l] = !this[l]

            setTimeout(() => (this[l] = false), 1000)
            this.loader = null
        },
    },

    mounted() {
        this.mostrarInformacion();
    },

    methods: {
         ...mapActions('Traspaso',['mostrarTraspasoMovimientosPendientes']),

        mostrarInformacion(){
            const codigo_despacho = localStorage.getItem('codigo_despacho');
                
            if (!codigo_despacho) {
                this.$router.push({path:'/'}); 
            } 
            this.loginDatos.codigo_despacho = codigo_despacho
            
           
             API
            .get('verificar_existe_cantidad_stock_ubicacion/' + this.loginDatos.codigo_despacho)
            .then(respuesta=>{
                this.verificarCantidad = respuesta.data.data;
               if (this.verificarCantidad > 0) {
                    this.mensaje = false
                    this.buscando = false
                    this.elegirNotaSalida()
                    this.elegirNotaEntrada()
                    this.editedItem.articulosMovimiento = []
                    API 
                    .get('traerEmpleados/' + this.loginDatos.codigo_despacho)
                    .then(respuesta=>this.empleados = respuesta.data.data)

                    API
                    .get('traer_empleados_bienes_patrimoniales')
                    .then(respuesta=>this.empleadosBienes = respuesta.data.data)
                        
               } else {
                    this.buscando = false
                    this.mensaje = true
                  
               }

            })

           
        },

        desabilitar: function () { 
            this.desabilitarFecha = false
        },

        formatoFechaNota (fechNota) {
            if (!fechNota) return null

            const [year, month, day] = fechNota.split('-')
            return `${day}/${month}/${year}`
        },

        formatoFechaEntrega (fechEntrega) {
            if (!fechEntrega) return null

            const [year, month, day] = fechEntrega.split('-')
            return `${day}/${month}/${year}`
        },

        btnSiguiente:function(){
            if (this.$refs.validarDatosGenerales.validate()) {
                this.formulario = 2
            }
        },

         elegirArticulo:function(item) {
            let { articulosMovimiento} = this.editedItem
            let cant = articulosMovimiento.filter(data =>data.id_ubicacion === item.id_ubicacion)
            
           
            if (cant.length > 0) {
                Swal.fire({
                    icon: 'info',
                    title: 'Ya existe en la lista de artículos a transferir',
                    showConfirmButton: false,
                    timer: 1500
                })
            } else {
                this.editedItem.articulosMovimiento.push({
                    fk_localizacion:item.fk_localizacion,
                    id_ubicacion :item.id_ubicacion,
                    id_detalle_articulo:'',
                    no_item: this.cantArrayArticulo + 1,
                    codigo:item.codigo,
                    descripcion:item.descripcion,
                    marca: item.marca,
                    modelo: item.modelo,
                    numero_activo:'',
                    numero_serie:'',
                    localizacion: item.localizacion,
                    cantidad_en_movimiento: item.cantidad_en_movimiento,
                    cantidad_pendiente_en_movimiento: item.cantidad_stock - item.cantidad_en_movimiento,
                    cantidad: item.cantidad_stock - item.cantidad_en_movimiento,
                    cantidad_stock:item.cantidad_stock,
                    observaciones:'',
                    alert:false,
                    fk_localizacion_destino:''
                })

                for (let index = 0; index < this.editedItem.articulosMovimiento.length; index++) {
                    
                    for (let indexDestino = 0; indexDestino < this.localizaciones_destino.length; indexDestino++) {
                       if (this.localizaciones_destino[indexDestino].id_localizacion == this.editedItem.articulosMovimiento[index].fk_localizacion) {
                           this.localizaciones_destino[indexDestino].disable = true
                       } else if ((this.localizaciones_destino[indexDestino].id_localizacion != this.editedItem.articulosMovimiento[index].fk_localizacion)) {
                           this.localizaciones_destino[indexDestino].disable = false
                       }
                        
                    }
                    
                }
            }

        },

        registrar:function(){
            if (this.editedItem.articulosMovimiento.length == 0) {
                Swal.fire({
                    icon: 'warning',
                    title: 'No hay artículos a transferir',
                    showConfirmButton: false,
                    timer: 1500
                }) 
                
            } else {
                
                if (this.$refs.validarDetalle.validate()) {
                    this.loader = 'btnRegistrarCargando'
                    this.editedItem.usuario = this.loginDatos.fk_usuario
                    this.editedItem.fk_despacho_origen  = this.loginDatos.codigo_despacho
                    this.editedItem.fk_despacho_destino = this.loginDatos.codigo_despacho
                     API 
                    .post('registrar_traspaso_nota_entrega', this.editedItem)
                    .then(respuesta=>{
                        if (respuesta.data.ok) {
                            const {id_movimiento_enc} = respuesta.data.data
                            localStorage.setItem('id_movimiento_enc', id_movimiento_enc)
                            this.mostrarMensajeRegistroExistoso(respuesta.data.mensajeAprobado)  
                            this.mostrarTraspasoMovimientosPendientes();
                            this.$router.push({path:'/editar_nota_de_entrega'}); 
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErroRegistroTraspasoSalida(respuesta.data.mensajeError)
                        }
                    })
                    
                }
            }
           
        },

        mostrarMensajeRegistroExistoso:function(mensajeAprobado){
            Swal.fire( 
                { 
                    icon:'success',
                    title:'Genial!',
                    text: mensajeAprobado,
                    showConfirmButton: false,
                    timer: 3000
                }
            )
        },

        mensajeErroRegistroTraspasoSalida: function (mensajeError) { 
          Swal.fire( 
            { 
              icon:'error',
              title:mensajeError,
              confirmButtonColor:'#B71C1C'
            }
          )
        },

        verificarCantidadMovimiento:function(index){
            var cantidad_solicitar = this.editedItem.articulosMovimiento[index].cantidad
            this.editedItem.articulosMovimiento[index].cantidad = parseInt(cantidad_solicitar)
            if (this.editedItem.articulosMovimiento[index].cantidad_pendiente_en_movimiento == cantidad_solicitar) {
                this.btnDisabledRegistrar = false
                this.editedItem.articulosMovimiento[index].alert = false
                this.$set(
                    this.editedItem.articulosMovimiento,
                    index,
                    this.editedItem.articulosMovimiento[index]
                );
            } else if (this.editedItem.articulosMovimiento[index].cantidad_pendiente_en_movimiento > cantidad_solicitar) {
                this.btnDisabledRegistrar = false
                this.editedItem.articulosMovimiento[index].alert = false
                this.$set(
                    this.editedItem.articulosMovimiento,
                    index,
                    this.editedItem.articulosMovimiento[index]
                );
            } else if (this.editedItem.articulosMovimiento[index].cantidad_pendiente_en_movimiento < cantidad_solicitar) {
                this.btnDisabledRegistrar = true
                this.editedItem.articulosMovimiento[index].alert = true
                this.$set(
                    this.editedItem.articulosMovimiento,
                    index,
                    this.editedItem.articulosMovimiento[index]
                );
            } 
        },

        quitarArticulo:function(index){
            this.editedItem.articulosMovimiento.splice(index, 1)
            this.updateItem()
         
                    
                
        },

        updateItem () {
            this.editedItem.articulosMovimiento.forEach((data, i) => {
            data.no_item = i + 1
        
            })
        },

        cerrarModal:function(){
            this.dialogArticulosDetalle = false
            this.elegirTodoDetalle = false
        },

        bucarArticulo:function(item){
             
                this.overlay = true
                setTimeout(() => {
                this.overlay = false
                //this.mensajeDetalleArticulo = false
                API 
                .get('mostrar_articulos_en_detalle_de_articulo_por_ubicacion/' + item.id_ubicacion)
                .then(respuesta=>{
                    this.datosDetalle = true
                    this.dialogArticulosDetalle = true
                    this.detallesArticulos = respuesta.data.data;
                    this.detallesArticulos = this.detallesArticulos
                    this.editedItem.articulosMovimiento.forEach(select =>{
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
                     } else {
                        this.dialogArticulosDetalle = true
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
                3000
                )
              

        },

         elegirDetalle:function(item){
           
            let { articulosMovimiento} = this.editedItem
            let verificar = articulosMovimiento.filter(data =>data.id_detalle_articulo === item.id_detalle_articulo)
            if (verificar.length > 0) {
                Swal.fire({
                    icon: 'info',
                    title: 'Ya existe en la lista de artículos a transferir',
                    showConfirmButton: false,
                    timer: 1500
                })
            } else {

                this.editedItem.articulosMovimiento.push({
                    id_detalle_articulo: item.id_detalle_articulo,
                    fk_localizacion:item.fk_localizacion,
                    id_ubicacion :item.id_ubicacion,
                    no_item: this.cantArrayArticulo + 1,
                    codigo:item.codigo,
                    descripcion:item.descripcion,
                    marca: item.marca,
                    modelo: item.modelo,
                    cantidad: 1, 
                    numero_activo: item.numero_activo,
                    numero_serie: item.numero_serie,
                    localizacion: item.localizacion,
                    observaciones:'',
                    fk_localizacion_destino:'',
                    cantidadDisabled:true,
                    alert:false,
                })

                this.detallesArticulos.splice(item, 1)
                 if (this.detallesArticulos.length == 0) {
                     this.dialogArticulosDetalle = false
                     this.btnElegirTodo = false
                 } else if (this.detallesArticulos.length == 1) {
                     this.dialogArticulosDetalle = true
                     this.btnElegirTodo = false
                 }

                  for (let index = 0; index < this.editedItem.articulosMovimiento.length; index++) {
                    
                    for (let indexDestino = 0; indexDestino < this.localizaciones_destino.length; indexDestino++) {
                       if (this.localizaciones_destino[indexDestino].id_localizacion == this.editedItem.articulosMovimiento[index].fk_localizacion) {
                           this.localizaciones_destino[indexDestino].disable = true
                       } else if ((this.localizaciones_destino[indexDestino].id_localizacion != this.editedItem.articulosMovimiento[index].fk_localizacion)) {
                           this.localizaciones_destino[indexDestino].disable = false
                       }
                        
                    }
                    
                }
                 
            }
            
        },

          elegirTodoPorDetalle:function(){
            if (this.elegirTodoDetalle == true) {
            Swal.fire({
                title: '¿Estas seguro de elegir todo?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
            }).then( async (result) => {
                if (result.isConfirmed) {
                    let detalle = this.detallesArticulos
                    for ( let i = 0; i < this.detallesArticulos.length; i++) {
                        detalle[i].cantidad = 1
                        detalle[i].cantidadDisabled = true
                        detalle[i].observaciones = ''
                        detalle[i].no_item = this.cantArrayArticulo + 1
                        this.editedItem.articulosMovimiento.push(detalle[i]) 
                    }
                   
                   this.elegirTodoDetalle = false
                   this.dialogArticulosDetalle = false
                } else if (result.dismiss) {
                    this.elegirTodoDetalle = false
                }
            })

            for (let index = 0; index < this.editedItem.articulosMovimiento.length; index++) {
            
                for (let indexDestino = 0; indexDestino < this.localizaciones_destino.length; indexDestino++) {
                    if (this.localizaciones_destino[indexDestino].id_localizacion == this.editedItem.articulosMovimiento[index].fk_localizacion) {
                        this.localizaciones_destino[indexDestino].disable = true
                    } else if ((this.localizaciones_destino[indexDestino].id_localizacion != this.editedItem.articulosMovimiento[index].fk_localizacion)) {
                           this.localizaciones_destino[indexDestino].disable = false
                    }
                    
                }
            
            }
            }
        },

        elegirNotaSalida(){
            if (this.editedItem.tipo_movimiento == 'NTS') {
                this.editedItem.fk_despacho_origen  = this.loginDatos.codigo_despacho
                this.datos = true
                API 
                .get('articulos_en_localizaciones_de_tipo_deposito_inventario/' + this.loginDatos.codigo_despacho)
                .then(respuesta=>{
                    this.desserts = respuesta.data.data
                    this.datos = false
                })

                 API 
                .get('mostrar_localizaciones_tipo_despacho/' + this.loginDatos.codigo_despacho)
                .then(respuesta=> this.localizaciones_destino = respuesta.data.data)
                this.editedItem.articulosMovimiento = []
            }

        },

        elegirNotaEntrada:function(){
            if (this.editedItem.tipo_movimiento == 'NTE') {
                this.editedItem.fk_despacho_origen  = this.loginDatos.codigo_despacho
                this.datos = true
                API 
                .get('articulos_en _localizaciones_de_tipo_deposito_despacho/' + this.loginDatos.codigo_despacho)
                .then(respuesta=>{
                    this.desserts = respuesta.data.data
                    this.datos = false
                })

                API 
                .get('mostrar_localizaciones_tipo_inventario/' + this.loginDatos.codigo_despacho)
                .then(respuesta=> this.localizaciones_destino = respuesta.data.data)
                this.editedItem.articulosMovimiento = []
            }
        }

        
    },
};
</script>
<style>
#tituloMovimiento{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

#cabeceraTituloMovimiento{
    padding: 13px;
    border-left: 15px solid#1F618D;
     
}

#campoObligarorio{
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size: 15px;
    color: black; 
}

#datosMovimiento{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size:15px;
}

.my-input input{
  text-transform: uppercase;
  
}


</style>