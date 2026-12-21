import { useParams } from 'react-router-dom';
import { academyModules } from '../../content';

export function useModuleParam() {
  const { moduleId } = useParams();
  return academyModules.find((m) => m.id === moduleId) ?? null;
}
