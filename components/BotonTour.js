import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORES, ESPACIOS } from '../utils/tema';

export default function BotonTour({ tour, seleccionado, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.boton,
        seleccionado && styles.seleccionado,
        pressed && styles.presionado,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${tour.nombre}, ${tour.precio} soles`}
      accessibilityState={{ selected: seleccionado }}
    >
      <Text
        style={[
          styles.nombre,
          seleccionado && styles.textoSeleccionado,
        ]}
        numberOfLines={2}
      >
        {tour.nombre}
      </Text>
      <View style={styles.precioRow}>
        <Text
          style={[
            styles.precio,
            seleccionado && styles.textoSeleccionado,
          ]}
        >
          S/ {tour.precio}
        </Text>
        <Text
          style={[
            styles.porPersona,
            seleccionado && styles.textoSeleccionadoSuave,
          ]}
        >
          / persona
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    flex: 1,
    backgroundColor: COLORES.superficie,
    borderWidth: 2,
    borderColor: COLORES.borde,
    borderRadius: 12,
    paddingVertical: ESPACIOS.md,
    paddingHorizontal: ESPACIOS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 92,
    gap: ESPACIOS.xs,
  },
  seleccionado: {
    borderColor: COLORES.primario,
    backgroundColor: COLORES.primarioSuave,
  },
  presionado: {
    opacity: 0.75,
  },
  nombre: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORES.textoPrincipal,
    textAlign: 'center',
  },
  precioRow: {
    alignItems: 'center',
  },
  precio: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORES.primario,
  },
  porPersona: {
    fontSize: 10,
    color: COLORES.textoTerciario,
  },
  textoSeleccionado: {
    color: COLORES.primario,
  },
  textoSeleccionadoSuave: {
    color: COLORES.primario,
  },
});