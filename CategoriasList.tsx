import React, { useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { useCategorias } from './useCategorias';

export default function CategoriasList() {
  const { loading, error, categorias, agregarCategoria, eliminarCategoria, editarCategoria } = useCategorias();
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [agregando, setAgregando] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [categoriaEditar, setCategoriaEditar] = useState<{ id: string; nombre: string } | null>(null);

  const handleAgregar = async () => {
    if (!nuevoNombre.trim()) return;
    setAgregando(true);
    await agregarCategoria(nuevoNombre.trim());
    setNuevoNombre('');
    setModalVisible(true);
    setAgregando(false);
    setTimeout(() => setModalVisible(false), 1800);
  };

  const handleEliminar = (id: string) => {
    Alert.alert(
      "Eliminar categoría",
      "¿Estás seguro de que quieres eliminar esta categoría?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Eliminar", onPress: () => eliminarCategoria(id) }
      ]
    );
  };

  const handleEditar = async () => {
    if (categoriaEditar && nuevoNombre.trim()) {
      await editarCategoria(categoriaEditar.id, nuevoNombre.trim());
      setNuevoNombre('');
      setCategoriaEditar(null);
    }
  };

  const iniciarEdicion = (cat: { id: string; nombre: string }) => {
    setCategoriaEditar(cat);
    setNuevoNombre(cat.nombre); // Llenar el campo de texto con el nombre actual
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10 }}>Cargando categorías...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={{ color: 'red', fontWeight: 'bold', fontSize: 18 }}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, color: 'green' }}>
              Categoria Agregada Exitosamente
            </Text>
          </View>
        </View>
      </Modal>
      <Text style={{ fontWeight: 'bold', fontSize: 22, marginBottom: 16 }}>
        Categorías
      </Text>
      <View style={{ flexDirection: 'row', marginBottom: 20 }}>
        <TextInput
          style={styles.input}
          placeholder="Nueva categoría"
          value={nuevoNombre}
          onChangeText={setNuevoNombre}
          editable={!agregando}
        />
        <TouchableOpacity
          style={styles.boton}
          onPress={categoriaEditar ? handleEditar : handleAgregar}
          disabled={agregando || !nuevoNombre.trim()}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            {categoriaEditar ? 'Guardar' : (agregando ? 'Agregando...' : 'Agregar')}
          </Text>
        </TouchableOpacity>
      </View>
      {categorias.map(cat => (
        <View key={cat.id} style={{ marginBottom: 12, alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{cat.nombre}</Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <TouchableOpacity
              onPress={() => iniciarEdicion(cat)}
              style={styles.boton}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleEliminar(cat.id)}
              style={[styles.boton, { marginLeft: 10 }]}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    minWidth: 150,
    backgroundColor: '#f9f9f9',
  },
  boton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});