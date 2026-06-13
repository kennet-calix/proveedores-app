import { useEffect, useState } from "react";
import Swal from "sweetalert2";

type Proveedor = {
  id: number;
  nombre: string;
  contacto: string;
  telefono: string;
  correo: string;
  direccion: string;
  producto: string;
};

type FormularioProveedor = {
  nombre: string;
  contacto: string;
  telefono: string;
  correo: string;
  direccion: string;
  producto: string;
};

function App() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [editando, setEditando] = useState(false);
  const [idEditar, setIdEditar] = useState<number | null>(null);

  const [formulario, setFormulario] = useState<FormularioProveedor>({
    nombre: "",
    contacto: "",
    telefono: "",
    correo: "",
    direccion: "",
    producto: "",
  });

  useEffect(() => {
    const datosGuardados = localStorage.getItem("proveedores");

    if (datosGuardados) {
      setProveedores(JSON.parse(datosGuardados));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("proveedores", JSON.stringify(proveedores));
  }, [proveedores]);

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      contacto: "",
      telefono: "",
      correo: "",
      direccion: "",
      producto: "",
    });
  };

  const validarFormulario = () => {
    if (
      formulario.nombre.trim() === "" ||
      formulario.contacto.trim() === "" ||
      formulario.telefono.trim() === "" ||
      formulario.correo.trim() === "" ||
      formulario.direccion.trim() === "" ||
      formulario.producto.trim() === ""
    ) {
      Swal.fire({
        icon: "error",
        title: "Campos vacíos",
        text: "Todos los campos son obligatorios.",
      });

      return false;
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoValido.test(formulario.correo)) {
      Swal.fire({
        icon: "error",
        title: "Correo inválido",
        text: "Ingrese un correo electrónico válido.",
      });

      return false;
    }

    if (formulario.telefono.length < 8) {
      Swal.fire({
        icon: "error",
        title: "Teléfono inválido",
        text: "El teléfono debe tener al menos 8 números.",
      });

      return false;
    }

    return true;
  };

  const guardarProveedor = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    if (editando && idEditar !== null) {
      const proveedoresActualizados = proveedores.map((proveedor) =>
        proveedor.id === idEditar
          ? { id: idEditar, ...formulario }
          : proveedor
      );

      setProveedores(proveedoresActualizados);
      setEditando(false);
      setIdEditar(null);

      Swal.fire({
        icon: "success",
        title: "Proveedor actualizado",
        text: "Los datos fueron modificados correctamente.",
      });
    } else {
      const nuevoProveedor: Proveedor = {
        id: Date.now(),
        ...formulario,
      };

      setProveedores([...proveedores, nuevoProveedor]);

      Swal.fire({
        icon: "success",
        title: "Proveedor registrado",
        text: "El proveedor fue guardado correctamente.",
      });
    }

    limpiarFormulario();
  };

  const editarProveedor = (proveedor: Proveedor) => {
    setFormulario({
      nombre: proveedor.nombre,
      contacto: proveedor.contacto,
      telefono: proveedor.telefono,
      correo: proveedor.correo,
      direccion: proveedor.direccion,
      producto: proveedor.producto,
    });

    setEditando(true);
    setIdEditar(proveedor.id);
  };

  const eliminarProveedor = (id: number) => {
    Swal.fire({
      title: "¿Eliminar proveedor?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        const proveedoresFiltrados = proveedores.filter(
          (proveedor) => proveedor.id !== id
        );

        setProveedores(proveedoresFiltrados);

        Swal.fire({
          icon: "success",
          title: "Proveedor eliminado",
          text: "El proveedor fue eliminado correctamente.",
        });
      }
    });
  };

  const cancelarEdicion = () => {
    limpiarFormulario();
    setEditando(false);
    setIdEditar(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-2xl bg-blue-700 p-6 text-center text-white shadow-lg">
          <h1 className="text-3xl font-bold">Gestión de Proveedores</h1>
          <p className="mt-2 text-blue-100">
            Sistema CRUD con React, TypeScript, Tailwind y Local Storage
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-5 text-xl font-bold text-gray-700">
              {editando ? "Editar proveedor" : "Registrar proveedor"}
            </h2>

            <form onSubmit={guardarProveedor} className="space-y-4">
              <div>
                <label className="mb-1 block font-semibold text-gray-700">
                  Nombre del proveedor
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formulario.nombre}
                  onChange={manejarCambio}
                  placeholder="Ej. Distribuidora Central"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-gray-700">
                  Persona de contacto
                </label>
                <input
                  type="text"
                  name="contacto"
                  value={formulario.contacto}
                  onChange={manejarCambio}
                  placeholder="Ej. Carlos Martínez"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-gray-700">
                  Teléfono
                </label>
                <input
                  type="number"
                  name="telefono"
                  value={formulario.telefono}
                  onChange={manejarCambio}
                  placeholder="Ej. 99998888"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-gray-700">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  name="correo"
                  value={formulario.correo}
                  onChange={manejarCambio}
                  placeholder="Ej. proveedor@gmail.com"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-gray-700">
                  Dirección
                </label>
                <input
                  type="text"
                  name="direccion"
                  value={formulario.direccion}
                  onChange={manejarCambio}
                  placeholder="Ej. Tegucigalpa, Honduras"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-gray-700">
                  Producto o servicio
                </label>
                <input
                  type="text"
                  name="producto"
                  value={formulario.producto}
                  onChange={manejarCambio}
                  placeholder="Ej. Papelería, limpieza, tecnología"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                >
                  {editando ? "Actualizar proveedor" : "Guardar proveedor"}
                </button>

                {editando && (
                  <button
                    type="button"
                    onClick={cancelarEdicion}
                    className="rounded-lg bg-gray-500 px-5 py-2 font-semibold text-white hover:bg-gray-600"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-5 text-xl font-bold text-gray-700">
              Lista de proveedores
            </h2>

            {proveedores.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
                No hay proveedores registrados.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-blue-700 text-white">
                      <th className="border px-3 py-2">Nombre</th>
                      <th className="border px-3 py-2">Contacto</th>
                      <th className="border px-3 py-2">Teléfono</th>
                      <th className="border px-3 py-2">Correo</th>
                      <th className="border px-3 py-2">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {proveedores.map((proveedor) => (
                      <tr
                        key={proveedor.id}
                        className="text-center hover:bg-gray-100"
                      >
                        <td className="border px-3 py-2">{proveedor.nombre}</td>
                        <td className="border px-3 py-2">
                          {proveedor.contacto}
                        </td>
                        <td className="border px-3 py-2">
                          {proveedor.telefono}
                        </td>
                        <td className="border px-3 py-2">{proveedor.correo}</td>
                        <td className="border px-3 py-2">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => editarProveedor(proveedor)}
                              className="rounded bg-yellow-500 px-3 py-1 font-semibold text-white hover:bg-yellow-600"
                            >
                              Editar
                            </button>

                            <button
                              onClick={() => eliminarProveedor(proveedor.id)}
                              className="rounded bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-700"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        {proveedores.length > 0 && (
          <section className="mt-6 rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-5 text-xl font-bold text-gray-700">
              Detalle de proveedores
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {proveedores.map((proveedor) => (
                <div
                  key={proveedor.id}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                >
                  <h3 className="mb-2 text-lg font-bold text-blue-700">
                    {proveedor.nombre}
                  </h3>

                  <p>
                    <strong>Contacto:</strong> {proveedor.contacto}
                  </p>
                  <p>
                    <strong>Teléfono:</strong> {proveedor.telefono}
                  </p>
                  <p>
                    <strong>Correo:</strong> {proveedor.correo}
                  </p>
                  <p>
                    <strong>Dirección:</strong> {proveedor.direccion}
                  </p>
                  <p>
                    <strong>Producto:</strong> {proveedor.producto}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;