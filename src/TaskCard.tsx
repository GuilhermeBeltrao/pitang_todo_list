// Importando ícones bonitões do Lucide
import { CheckCircle2, CircleX, Trash2 } from "lucide-react";

interface TaskCardProps {
  task: string;
  completed: boolean;
  index: number;
  onConclude: (index: number) => void;
  onDelete: (index: number) => void;
}

export default function TaskCard({ task, completed, index, onConclude, onDelete }: TaskCardProps) {
  return (
    <li 
      className="w-96 flex flex-row justify-between items-center px-4 py-3 mt-4 bg-neutral-900 border border-neutral-800 rounded-lg group hover:border-neutral-700 transition-all shadow-md" 
      key={index}
    >
      <span className={`text-sm font-medium truncate pr-4 ${completed ? 'text-green-400 line-through' : 'text-neutral-200'}`}>
        {task}
      </span>
      
      <div className="flex gap-3 items-center">
        <button 
          className={`p-1.5 text-neutral-500 rounded-md transition-colors ${completed ? 'hover:text-red-400 hover:bg-red-400/10' : 'hover:text-green-400 hover:bg-green-400/10'}`}
          onClick={() => onConclude(index)}
          title="Concluir"
        >
          {
            completed ? (
              <CircleX size={18} />
            ) : (
              <CheckCircle2 size={18} />
            )
          }
        </button>

        <button 
          className="p-1.5 text-neutral-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-md transition-colors"
          onClick={() => onDelete(index)}
          title="Excluir"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  );
}