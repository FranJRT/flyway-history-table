'use client'
import { useState, useEffect } from 'react'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  AreaChart, Area, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

interface FlywaySchemaHistory {
  version: string
  description: string
  script: string
  checksum: string
  execution_time: number
  success: boolean
}

interface ApiResponse {
  data: FlywaySchemaHistory[]
  metadata: {
    table: string
    fields: string[]
    count: number
  }
}

export default function DashboardPage() {
  const [data, setData] = useState<FlywaySchemaHistory[]>([])
  const [filteredData, setFilteredData] = useState<FlywaySchemaHistory[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<Record<string, string>>({
    version: '',
    description: '',
    script: '',
    checksum: '',
    execution_time: '',
    success: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data')
        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }
        const result: ApiResponse = await response.json()
        setData(result.data)
        setFilteredData(result.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    const applyFilters = () => {
      let result = [...data]

      if (filters.version) {
        result = result.filter(item => item.version.includes(filters.version))
      }
      if (filters.description) {
        result = result.filter(item => item.description.toLowerCase().includes(filters.description.toLowerCase()))
      }
      if (filters.script) {
        result = result.filter(item => item.script.toLowerCase().includes(filters.script.toLowerCase()))
      }
      if (filters.checksum) {
        result = result.filter(item => item.checksum.includes(filters.checksum))
      }
      if (filters.execution_time) {
        result = result.filter(item => item.execution_time.toString().includes(filters.execution_time))
      }
      if (filters.success) {
        const successFilter = filters.success.toLowerCase()
        result = result.filter(item => item.success.toString().toLowerCase().includes(successFilter))
      }

      setFilteredData(result)
    }

    applyFilters()
  }, [filters, data])

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl font-medium text-gray-700">Cargando datos...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl font-medium text-red-600">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Historial de Esquemas Flyway</h1>
          <p className="text-gray-600 mb-6">Dashboard que muestra el historial de migraciones de la base de datos aplicadas mediante Flyway.</p>

          {/* Filtros */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Versión</label>
              <input
                type="text"
                value={filters.version}
                onChange={(e) => handleFilterChange('version', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Filtrar por versión"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
              <input
                type="text"
                value={filters.description}
                onChange={(e) => handleFilterChange('description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Filtrar por descripción"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Script</label>
              <input
                type="text"
                value={filters.script}
                onChange={(e) => handleFilterChange('script', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Filtrar por script"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Checksum</label>
              <input
                type="text"
                value={filters.checksum}
                onChange={(e) => handleFilterChange('checksum', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Filtrar por checksum"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tiempo de Ejecución</label>
              <input
                type="text"
                value={filters.execution_time}
                onChange={(e) => handleFilterChange('execution_time', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Filtrar por tiempo de ejecución"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Éxito</label>
              <input
                type="text"
                value={filters.success}
                onChange={(e) => handleFilterChange('success', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Filtrar por éxito (true/false)"
              />
            </div>
          </div>

          {/* Tabla */}
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Versión</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descripción</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Script</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Checksum</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tiempo de Ejecución (ms)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Éxito</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.version}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.description}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate" title={item.script}>{item.script}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.checksum}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.execution_time}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {item.success ? 'Éxito' : 'Fallido'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">No hay datos disponibles</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}