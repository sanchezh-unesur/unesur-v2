import { createBrowserRouter, RouterProvider } from 'react-router'
import Index from './components/Index'
import OfertaAcademicaPage from './components/OfertaAcademica/OfertaAcademicaPage'
import LibrosPage from './components/Libros/LibrosPage'
import Extension from './components/Extension'
import Autoridades from './components/Autoridades/Autoridades'
import DecretoCreacion from './components/DecretoCreacion/DecretoCreacion'
import ResenaHistorica from './components/ResenaHistorica/ResenaHistorica'
import ResenaDetalle from './components/ResenaHistorica/ResenaDetalle'
import UniversidadLanding from './components/Universidad/UniversidadLanding'
import MisionYVisionPage from './components/Universidad/MisionYVisionPage'
import ObjetivosInstitucionalesPage from './components/Universidad/ObjetivosInstitucionalesPage'
import SimbolosPage from './components/Universidad/SimbolosPage'
import ImportanciaSurDelLagoPage from './components/Universidad/ImportanciaSurDelLagoPage'
import SedesPage from './components/Universidad/SedesPage'
import CreacionIntelectual from './components/Postgrado/CreacionIntelectual'
import OfertaAcademica from './components/Postgrado/OfertaAcademica'
import NoConducente from './components/Postgrado/NoConducente'
import ProgramaDetalle from './components/Postgrado/ProgramaDetalle'
import WIP from './components/WIP'

const router = createBrowserRouter([
  {
    element: <Index />,
    children: [
      { index: true, element: <UniversidadLanding /> },
      { path: 'academia', element: <OfertaAcademicaPage /> },
      { path: 'investigacion', element: <WIP /> },
      { path: 'extension', element: <Extension /> },
      { path: 'fondo-editorial', element: <LibrosPage /> },
      { path: 'campus-virtual', element: <WIP /> },
      { path: 'universidad/autoridades', element: <Autoridades /> },
      { path: 'universidad/decreto-creacion', element: <DecretoCreacion /> },
      { path: 'universidad/resena-historica', element: <ResenaHistorica /> },
      { path: 'universidad/resena-historica/:slug', element: <ResenaDetalle /> },
      { path: 'universidad/mision-vision', element: <MisionYVisionPage /> },
      { path: 'universidad/objetivos-institucionales', element: <ObjetivosInstitucionalesPage /> },
      { path: 'universidad/simbolos', element: <SimbolosPage /> },
      { path: 'universidad/importancia-sur-del-lago', element: <ImportanciaSurDelLagoPage /> },
      { path: 'universidad/sedes', element: <SedesPage /> },
      { path: 'investigacion/creacion-intelectual', element: <CreacionIntelectual /> },
      { path: 'postgrado/oferta-academica', element: <OfertaAcademica /> },
      { path: 'investigacion/curso-no-conducente', element: <NoConducente /> },
      { path: 'postgrado/programa/:id', element: <ProgramaDetalle /> },
      { path: '*', element: <WIP /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App