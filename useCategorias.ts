import { useEffect, useState } from 'react';
import pb from './db';

export interface Categoria {
    id: string;
    nombre: string;
}

export function useCategorias() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    const fetchCategorias = () => {
        setLoading(true);
        pb.collection('Categorias')
            .getFullList({ sort: '-created' })
            .then((records: any[]) => {
                setCategorias(records.map(r => ({ id: r.id, nombre: r.nombre })));
                setLoading(false);
            })
            .catch(() => {
                setError('Error al cargar las categorías');
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchCategorias();
    }, []);

    const agregarCategoria = async (nombre: string) => {
        try {
            await pb.collection('Categorias').create({ nombre });
            fetchCategorias();
        } catch (e) {
            setError('Error al agregar la categoría');
        }
    };
    const eliminarCategoria = async (id: string) => {
        try {
            await pb.collection('Categorias').delete(id);
            fetchCategorias();
        } catch (e) {
            setError('Error al eliminar la categoría');
        }
    };

    const editarCategoria = async (id: string, nombre: string) => {
        try {
            await pb.collection('Categorias').update(id, { nombre });
            fetchCategorias();
        } catch (e) {
            setError('Error al editar la categoría');
        }
    };

    return { loading, error, categorias, agregarCategoria, eliminarCategoria, editarCategoria };
    }


