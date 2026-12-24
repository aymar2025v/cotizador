import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORES, ESPACIOS } from '../utils/tema';
import { formatearSoles } from '../utils/cotizacion';

export default function TarjetaCotizacion({ tour, personas, resultado }) {
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Resumen de cotización</Text>
      <Text style={styles.subtitulo}>
        {tour.nombre} · {personas} {personas === 1 ? 'persona' : 'personas'}
      </Text>

      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Subtotal</Text>
        <Text style={styles.valor}>
          S/ {formatearSoles(resultado.subtotal)}
        </Text>
      </View>

      <View style={styles.fila}>
        <Text style={styles.etiqueta}>
          Descuento {resultado.aplicaDescuento ? '(10 %)' : ''}
        </Text>
        <Text
          style={[
            styles.valor,
            resultado.aplicaDescuento && styles.valorDescuento,
          ]}
        >
          {resultado.aplicaDescuento
            ? `- S/ ${formatearSoles(resultado.descuento)}`
            : 'S/ 0.00'}
        </Text>
      </View>

      <View style={styles.separador} />

      <View style={styles.fila}>
        <Text style={styles.totalEtiqueta}>Total a pagar</Text>
        <Text style={styles.totalValor}>
          S/ {formatearSoles(resultado.total)}
        </Text>
      </View>

      <Text style={styles.nota}>
        {resultado.aplicaDescuento
          ? 'Se aplicó el 10 % de descuento por reservar desde 5 personas.'
          : 'El descuento del 10 % aplica desde 5 personas.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    width: '100%',
    backgroundColor: COLORES.superficie,
    borderWidth: 2,
    borderColor: COLORES.primario,
    borderRadius: 14,
    padding: ESPACIOS.xl,
    marginTop: ESPACIOS.lg,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORES.textoPrincipal,
  },
  subtitulo: {
    fontSize: 13,
    color: COLORES.textoTerciario,
    marginBottom: ESPACIOS.lg,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingVertical: ESPACIOS.sm,
  },
  etiqueta: {
    fontSize: 15,
    color: COLORES.textoSecundario,
  },
  valor: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORES.textoPrincipal,
  },
  valorDescuento: {
    color: COLORES.exito,
  },
  separador: {
    height: 1,
    backgroundColor: COLORES.secundario,
    marginVertical: ESPACIOS.sm,
  },
  totalEtiqueta: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORES.textoPrincipal,
  },
  totalValor: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORES.primario,
  },
  nota: {
    fontSize: 12,
    color: COLORES.textoTerciario,
    marginTop: ESPACIOS.md,
    fontStyle: 'italic',
  },
});