// CreateQuiz.jsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase'; // Instancia Firestore

const CreateQuiz = () => {
  const [activities, setActivities] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('');
  const [attempts, setAttempts] = useState('');
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], correct: '' },
  ]);

  // Cargar lista de actividades al montar
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'activities'));
        const acts = [];
        querySnapshot.forEach((doc) => {
          acts.push({ id: doc.id, ...doc.data() });
        });
        setActivities(acts);
      } catch (error) {
        console.error('Error al obtener actividades:', error);
      }
    };
    fetchActivities();
  }, []);

  // Agregar una nueva pregunta vacía
  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: '', options: ['', '', '', ''], correct: '' },
    ]);
  };

  // Remover una pregunta por índice
  const removeQuestion = (index) => {
    const newQs = questions.filter((_, i) => i !== index);
    setQuestions(newQs);
  };

  // Manejar cambio en inputs de preguntas y opciones
  const handleQuestionChange = (index, field, value) => {
    const newQs = [...questions];
    if (field === 'question' || field === 'correct') {
      newQs[index][field] = value;
    }
    setQuestions(newQs);
  };
  const handleOptionChange = (qIndex, optIndex, value) => {
    const newQs = [...questions];
    newQs[qIndex].options[optIndex] = value;
    setQuestions(newQs);
  };

  // Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedActivity) {
      alert('Seleccione una actividad.');
      return;
    }
    // Construir el objeto según la estructura requerida
    const quizData = {
      title,
      description,
      time: Number(time),
      attempts: Number(attempts),
      questions,
    };
    try {
      // Guardar en Firestore: colección activities -> doc actividad -> subcolección quizzes
      await addDoc(
        collection(db, 'activities', selectedActivity, 'quizzes'),
        quizData
      );
      alert('Quiz creado exitosamente.');
      // Resetear formulario (opcional)
      setTitle('');
      setDescription('');
      setTime('');
      setAttempts('');
      setQuestions([{ question: '', options: ['', '', '', ''], correct: '' }]);
    } catch (error) {
      console.error('Error al crear quiz:', error);
      alert('Error al guardar el quiz.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4">Crear Nuevo Quiz</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Seleccionar actividad */}
        <div>
          <label className="block mb-1 font-medium">Actividad:</label>
          <select
            value={selectedActivity}
            onChange={(e) => setSelectedActivity(e.target.value)}
            className="w-full border border-gray-300 rounded p-2"
          >
            <option value="">-- Seleccione una actividad --</option>
            {activities.map((act) => (
              <option key={act.id} value={act.id}>
                {act.name || act.id}
              </option>
            ))}
          </select>
        </div>
        {/* Título */}
        <div>
          <label className="block mb-1 font-medium">Título del Quiz:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded p-2"
            required
          />
        </div>
        {/* Descripción */}
        <div>
          <label className="block mb-1 font-medium">Descripción:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded p-2"
            rows="3"
            required
          />
        </div>
        {/* Tiempo e Intentos */}
        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="block mb-1 font-medium">Tiempo (min):</label>
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block mb-1 font-medium">Intentos:</label>
            <input
              type="number"
              value={attempts}
              onChange={(e) => setAttempts(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
              required
            />
          </div>
        </div>
        {/* Preguntas Dinámicas */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Preguntas</h3>
          {questions.map((q, index) => (
            <div key={index} className="border border-gray-200 rounded p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Pregunta {index + 1}</span>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Eliminar
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Enunciado de la pregunta"
                value={q.question}
                onChange={(e) =>
                  handleQuestionChange(index, 'question', e.target.value)
                }
                className="w-full border border-gray-300 rounded p-2 mb-2"
                required
              />
              <div className="grid grid-cols-2 gap-2 mb-2">
                {q.options.map((opt, optIndex) => (
                  <input
                    key={optIndex}
                    type="text"
                    placeholder={`Opción ${String.fromCharCode(65 + optIndex)}`}
                    value={opt}
                    onChange={(e) =>
                      handleOptionChange(index, optIndex, e.target.value)
                    }
                    className="border border-gray-300 rounded p-2"
                    required
                  />
                ))}
              </div>
              <input
                type="text"
                placeholder="Respuesta correcta"
                value={q.correct}
                onChange={(e) =>
                  handleQuestionChange(index, 'correct', e.target.value)
                }
                className="w-full border border-gray-300 rounded p-2"
                required
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addQuestion}
            className="text-purple-600 hover:text-purple-800"
          >
            + Agregar pregunta
          </button>
        </div>
        {/* Botón Guardar */}
        <button
          type="submit"
          className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Guardar Quiz
        </button>
      </form>
    </div>
  );
};

export default CreateQuiz;
