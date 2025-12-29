import apiClient from './client';

// Información de contratación
export interface Contratacion {
  id: number;
  trabajador: number;
  anio: number;
  tipo_contrato: string;
  cargo: string;
  salario_contratado: string;
  municipio_base: string;
  fecha_inicio_contrato?: string;
  fecha_final_contrato?: string;
  fecha_creacion: string;
  fecha_actualizacion: string;
  contrato_activo?: boolean;
  dias_restantes?: number;
}

// Modelo principal de Trabajador/Employee
export interface Employee {
  id: number;
  // Campos de identificación
  numero: string; // Número de documento (cédula)
  tipo: 'CC' | 'CE' | 'PA' | 'TI'; // Tipo de identificación
  fecha_expedicion_cedula: string;
  fecha_nacimiento: string;

  // Nombres y apellidos
  primer_apellido: string;
  segundo_apellido?: string;
  primer_nombre: string;
  segundo_nombre?: string;

  // Campos calculados (read-only)
  nombre_completo: string;
  edad: number;

  // Relaciones
  contratacion?: Contratacion; // Contratación actual (si existe)

  // Campos de auditoría
  fecha_creacion: string;
  fecha_actualizacion: string;
}

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await apiClient.get('/trabajadores/');
  return response.data;
};

export const getEmployeeById = async (id: number): Promise<Employee> => {
  const response = await apiClient.get(`/trabajadores/${id}/`);
  return response.data;
};

export const searchEmployees = async (query: string): Promise<Employee[]> => {
  const response = await apiClient.get('/trabajadores/', {
    params: { search: query }
  });
  return response.data;
};

export const createEmployee = async (employee: Partial<Employee>): Promise<Employee> => {
  const response = await apiClient.post('/trabajadores/', employee);
  return response.data;
};

export const updateEmployee = async (id: number, employee: Partial<Employee>): Promise<Employee> => {
  const response = await apiClient.patch(`/trabajadores/${id}/`, employee);
  return response.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await apiClient.delete(`/trabajadores/${id}/`);
};
