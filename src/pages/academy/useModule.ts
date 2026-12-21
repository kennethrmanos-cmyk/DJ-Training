import { useParams } from 'react-router-dom';
import { allModules } from '../../content';

export function useModuleParam() {
  const { moduleId } = useParams();
  return allModules.find((m) => m.id === moduleId) ?? null;
}
