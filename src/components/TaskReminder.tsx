import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  db, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from '../firebase';
import { 
  HiPlus as Plus, 
  HiCheck as Check, 
  HiTrash as Trash, 
  HiClock as Clock,
  HiExclamationCircle as AlertCircle
} from 'react-icons/hi2';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
  dueDate?: string;
  userId: string;
  role: string;
  createdAt: any;
}

interface TaskReminderProps {
  user: any;
  t: any;
}

const TaskReminder: React.FC<TaskReminderProps> = ({ user, t }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, "tasks"),
      where("userId", "==", user.uid),
      where("role", "==", user.role || 'client')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Task[];
      
      // Sort tasks: pending first, then by priority, then by date
      taskList.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        const priorityScore = { 'High': 3, 'Medium': 2, 'Low': 1 };
        if (priorityScore[a.priority] !== priorityScore[b.priority]) {
          return priorityScore[b.priority] - priorityScore[a.priority];
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });

      setTasks(taskList);
    });

    return () => unsubscribe();
  }, [user]);

  const addTask = async () => {
    if (!newTaskTitle.trim()) return;

    try {
      await addDoc(collection(db, "tasks"), {
        title: newTaskTitle,
        completed: false,
        priority,
        userId: user.uid,
        role: user.role || 'client',
        createdAt: serverTimestamp()
      });
      setNewTaskTitle('');
      setIsAdding(false);
      setPriority('Medium');
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      await updateDoc(doc(db, "tasks", task.id), {
        completed: !task.completed
      });
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await deleteDoc(doc(db, "tasks", id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'High': return 'text-rose-500 bg-rose-50';
      case 'Medium': return 'text-amber-500 bg-amber-50';
      case 'Low': return 'text-emerald-500 bg-emerald-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5 text-brand-teal" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 leading-tight">{t.portal.reminders.title}</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              {tasks.filter(t => !t.completed).length} {t.portal.reminders.pending}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="p-2 hover:bg-brand-teal/10 rounded-xl text-brand-teal transition-all"
        >
          <Plus className={`w-5 h-5 transition-transform duration-300 ${isAdding ? 'rotate-45' : ''}`} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {isAdding && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-2xl p-4 space-y-3 border border-slate-200 shadow-inner"
            >
              <input 
                autoFocus
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder={t.portal.reminders.placeholder}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
              />
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-1">
                  {(['Low', 'Medium', 'High'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                        priority === p 
                          ? getPriorityColor(p) + ' ring-1 ring-inset ring-current'
                          : 'bg-white text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      {p === 'High' ? t.portal.reminders.priorities.high : 
                       p === 'Medium' ? t.portal.reminders.priorities.medium : 
                       t.portal.reminders.priorities.low}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={addTask}
                  disabled={!newTaskTitle.trim()}
                  className="px-4 py-1.5 bg-brand-teal text-white rounded-lg text-xs font-black uppercase tracking-widest disabled:opacity-50 hover:bg-teal-600 transition-all shadow-lg shadow-brand-teal/20"
                >
                  {t.portal.reminders.add}
                </button>
              </div>
            </motion.div>
          )}

          {tasks.length === 0 && !isAdding ? (
            <div className="flex flex-col items-center justify-center py-10 opacity-40">
              <AlertCircle className="w-8 h-8 mb-2" />
              <p className="text-xs font-bold text-slate-500">{t.portal.reminders.noTasks}</p>
            </div>
          ) : (
            tasks.map((task) => (
              <motion.div 
                layout
                key={task.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`group flex items-center justify-between p-3 rounded-2xl border transition-all ${
                  task.completed 
                    ? 'bg-slate-50/50 border-slate-100 opacity-60' 
                    : 'bg-white border-slate-200 hover:shadow-md hover:border-brand-teal/20'
                }`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <button 
                    onClick={() => toggleTask(task)}
                    className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                      task.completed 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : 'border-slate-300 hover:border-brand-teal text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold truncate ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[8px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded-md ${getPriorityColor(task.priority)}`}>
                        {task.priority === 'High' ? t.portal.reminders.priorities.high :
                         task.priority === 'Medium' ? t.portal.reminders.priorities.medium :
                         t.portal.reminders.priorities.low}
                      </span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                >
                  <Trash className="w-4 h-4" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TaskReminder;
