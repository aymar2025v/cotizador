import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  Image,
} from 'react-native';
import BotonTour from './components/BotonTour';
import TarjetaCotizacion from './components/TarjetaCotizacion';
import { COLORES, ESPACIOS } from './utils/tema';
import {
  TOURS,
  validarPersonas,
  calcularCotizacion,
} from './utils/cotizacion';

export default function App() {
  const [tourSeleccionado, setTourSeleccionado] = useState(null);
  const [personasTxt, setPersonasTxt] = useState('');
  const [resultado, setResultado] = useState(null);

  const seleccionarTour = (tour) => {
    setTourSeleccionado(tour);
    setResultado(null);
  };

  const cambiarPersonas = (texto) => {
    setPersonasTxt(texto);
    setResultado(null);
  };

  const cotizar = () => {
    if (!tourSeleccionado) {
      Alert.alert(
        'Falta seleccionar un tour',
        'Elige una de las tres opciones: Uros, Taquile o Amantaní.'
      );
      return;
    }

    const validacion = validarPersonas(personasTxt);
    if (!validacion.ok) {
      Alert.alert('Cantidad inválida', validacion.error);
      return;
    }

    const calculo = calcularCotizacion(tourSeleccionado, validacion.personas);
    setResultado({ ...calculo, personas: validacion.personas });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={styles.pantalla}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.contenido}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.banner}>
              <Image
                source={require('./assets/lago.jpg')}
                style={styles.bannerImagen}
                resizeMode="cover"
              />
              <View style={styles.bannerOverlay} />
              <View style={styles.bannerTexto}>
                <Text style={styles.bannerTitulo}>Cotizador de Tours</Text>
                <Text style={styles.bannerSubtitulo}>
                  Lago Titicaca · Puno
                </Text>
              </View>
            </View>

            <Text style={styles.seccion}>Elige tu tour</Text>
            <View style={styles.filaTours}>
              {TOURS.map((tour) => (
                <BotonTour
                  key={tour.id}
                  tour={tour}
                  seleccionado={tourSeleccionado?.id === tour.id}
                  onPress={() => seleccionarTour(tour)}
                />
              ))}
            </View>

            <Text style={styles.seccion}>Cantidad de personas</Text>
            <TextInput
              style={styles.input}
              value={personasTxt}
              onChangeText={cambiarPersonas}
              placeholder="Entre 1 y 20"
              placeholderTextColor={COLORES.placeholder}
              keyboardType="numeric"
              maxLength={2}
              accessibilityLabel="Cantidad de personas"
            />

            <TouchableOpacity
              style={[
                styles.botonCotizar,
                !tourSeleccionado && styles.botonDeshabilitado,
              ]}
              onPress={cotizar}
              accessibilityRole="button"
              accessibilityLabel="Cotizar tour"
            >
              <Text style={styles.textoBoton}>Cotizar</Text>
            </TouchableOpacity>

            {resultado && tourSeleccionado && (
              <TarjetaCotizacion
                tour={tourSeleccionado}
                personas={resultado.personas}
                resultado={resultado}
              />
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORES.fondo },
  pantalla: { flex: 1 },
  contenido: {
    padding: ESPACIOS.lg,
    paddingBottom: ESPACIOS.xxl,
  },
  banner: {
    height: 150,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: ESPACIOS.xl,
    backgroundColor: COLORES.textoPrincipal,
  },
  bannerImagen: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
  },
  bannerTexto: {
    position: 'absolute',
    bottom: ESPACIOS.md,
    left: ESPACIOS.md,
    right: ESPACIOS.md,
  },
  bannerTitulo: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  bannerSubtitulo: {
    color: '#e2e8f0',
    fontSize: 13,
  },
  seccion: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORES.textoSecundario,
    marginBottom: ESPACIOS.sm,
  },
  filaTours: {
    flexDirection: 'row',
    gap: ESPACIOS.sm,
    marginBottom: ESPACIOS.xl,
  },
  input: {
    backgroundColor: COLORES.superficie,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 10,
    paddingHorizontal: ESPACIOS.md + 2,
    paddingVertical: ESPACIOS.md,
    fontSize: 18,
    color: COLORES.textoPrincipal,
    marginBottom: ESPACIOS.lg,
  },
  botonCotizar: {
    backgroundColor: COLORES.primario,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonDeshabilitado: {
    backgroundColor: COLORES.borde,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});