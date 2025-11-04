'use client'

import { useState } from 'react'
import { Dumbbell, Target, Utensils, Users, Play, ChevronRight, Star, Trophy, Zap, Calculator } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('treinos')
  const [calories, setCalories] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [age, setAge] = useState('')

  const calculateCalories = () => {
    if (!weight || !height || !age) return 0
    // Fórmula Harris-Benedict para homens (aproximada)
    const bmr = 88.362 + (13.397 * parseFloat(weight)) + (4.799 * parseFloat(height)) - (5.677 * parseFloat(age))
    return Math.round(bmr * 1.7) // Fator de atividade para ganho muscular
  }

  const workouts = [
    {
      title: "Treino de Peito Explosivo",
      duration: "45 min",
      level: "Intermediário",
      exercises: "8 exercícios",
      image: "💪"
    },
    {
      title: "Costas Gigantes",
      duration: "50 min", 
      level: "Avançado",
      exercises: "10 exercícios",
      image: "🔥"
    },
    {
      title: "Pernas Monstro",
      duration: "60 min",
      level: "Avançado", 
      exercises: "12 exercícios",
      image: "⚡"
    },
    {
      title: "Braços de Aço",
      duration: "40 min",
      level: "Iniciante",
      exercises: "6 exercícios", 
      image: "💥"
    }
  ]

  const meals = [
    {
      name: "Café da Manhã Anabólico",
      calories: "850 kcal",
      protein: "45g proteína",
      ingredients: "Ovos, aveia, banana, whey"
    },
    {
      name: "Almoço do Campeão", 
      calories: "1200 kcal",
      protein: "60g proteína",
      ingredients: "Frango, arroz, batata doce"
    },
    {
      name: "Jantar Poderoso",
      calories: "900 kcal", 
      protein: "50g proteína",
      ingredients: "Carne, macarrão, brócolis"
    },
    {
      name: "Lanche Pré-Treino",
      calories: "400 kcal",
      protein: "25g proteína", 
      ingredients: "Whey, banana, pasta de amendoim"
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-black via-red-900/20 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-red-500 to-white bg-clip-text text-transparent">
              GANHAR
            </h1>
            <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent">
              MASSA MUSCULAR
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-gray-300">
            O SEGREDO PARA TRANSFORMAR SEU CORPO EM UMA MÁQUINA DE MÚSCULOS
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              COMEÇAR AGORA 🔥
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300">
              <Play className="w-5 h-5 inline mr-2" />
              ASSISTIR VÍDEO
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500">10K+</div>
              <div className="text-sm text-gray-400">TRANSFORMAÇÕES</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500">500+</div>
              <div className="text-sm text-gray-400">TREINOS</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500">95%</div>
              <div className="text-sm text-gray-400">SUCESSO</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500">8KG</div>
              <div className="text-sm text-gray-400">GANHO MÉDIO</div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'treinos', label: 'TREINOS', icon: Dumbbell },
              { id: 'nutricao', label: 'NUTRIÇÃO', icon: Utensils },
              { id: 'calculadora', label: 'CALCULADORA', icon: Calculator },
              { id: 'comunidade', label: 'COMUNIDADE', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                    activeTab === tab.id 
                      ? 'bg-red-600 text-white' 
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Treinos */}
          {activeTab === 'treinos' && (
            <div>
              <h2 className="text-4xl font-bold text-center mb-12 text-red-500">
                TREINOS PARA EXPLOSÃO MUSCULAR
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {workouts.map((workout, index) => (
                  <div key={index} className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-all duration-300 border border-gray-800 hover:border-red-500">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl">{workout.image}</span>
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        {workout.level}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">{workout.title}</h3>
                    <div className="flex justify-between text-gray-400 text-sm mb-4">
                      <span>⏱️ {workout.duration}</span>
                      <span>🏋️ {workout.exercises}</span>
                    </div>
                    <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-bold transition-all duration-300">
                      INICIAR TREINO
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nutrição */}
          {activeTab === 'nutricao' && (
            <div>
              <h2 className="text-4xl font-bold text-center mb-12 text-red-500">
                NUTRIÇÃO PARA CRESCIMENTO
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {meals.map((meal, index) => (
                  <div key={index} className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-red-500 transition-all duration-300">
                    <h3 className="text-xl font-bold mb-3 text-white">{meal.name}</h3>
                    <div className="flex justify-between mb-3">
                      <span className="text-red-500 font-bold">{meal.calories}</span>
                      <span className="text-green-500 font-bold">{meal.protein}</span>
                    </div>
                    <p className="text-gray-400 mb-4">{meal.ingredients}</p>
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-bold transition-all duration-300">
                      VER RECEITA
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Calculadora */}
          {activeTab === 'calculadora' && (
            <div>
              <h2 className="text-4xl font-bold text-center mb-12 text-red-500">
                CALCULADORA DE CALORIAS
              </h2>
              <div className="max-w-2xl mx-auto bg-gray-900 rounded-lg p-8 border border-gray-800">
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-300">Peso (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-red-500 focus:outline-none"
                      placeholder="75"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-300">Altura (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-red-500 focus:outline-none"
                      placeholder="175"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-300">Idade</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-red-500 focus:outline-none"
                      placeholder="25"
                    />
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-red-600 rounded-lg p-6 mb-4">
                    <div className="text-3xl font-bold text-white mb-2">
                      {calculateCalories()} kcal/dia
                    </div>
                    <div className="text-red-100">Para ganho de massa muscular</div>
                  </div>
                  <p className="text-gray-400 text-sm">
                    * Cálculo baseado na fórmula Harris-Benedict com fator de atividade para ganho muscular
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Comunidade */}
          {activeTab === 'comunidade' && (
            <div>
              <h2 className="text-4xl font-bold text-center mb-12 text-red-500">
                COMUNIDADE DE GUERREIROS
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-xl font-bold">
                      M
                    </div>
                    <div className="ml-3">
                      <div className="font-bold">Marcos Silva</div>
                      <div className="text-sm text-gray-400">Ganhou 12kg em 6 meses</div>
                    </div>
                  </div>
                  <p className="text-gray-300">
                    "Incrível! Nunca pensei que conseguiria ganhar tanto músculo. Os treinos são intensos mas funcionam!"
                  </p>
                  <div className="flex mt-4">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-xl font-bold">
                      A
                    </div>
                    <div className="ml-3">
                      <div className="font-bold">Ana Costa</div>
                      <div className="text-sm text-gray-400">Transformação em 4 meses</div>
                    </div>
                  </div>
                  <p className="text-gray-300">
                    "A nutrição fez toda diferença! Finalmente consegui ganhar massa magra de forma saudável."
                  </p>
                  <div className="flex mt-4">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold">
                      R
                    </div>
                    <div className="ml-3">
                      <div className="font-bold">Rafael Mendes</div>
                      <div className="text-sm text-gray-400">De 65kg para 78kg</div>
                    </div>
                  </div>
                  <p className="text-gray-300">
                    "Programa completo! Treino, dieta e suplementação. Resultado garantido para quem se dedica!"
                  </p>
                  <div className="flex mt-4">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 bg-gradient-to-r from-red-600 to-red-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            PRONTO PARA A TRANSFORMAÇÃO?
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Junte-se a milhares que já mudaram suas vidas. Comece hoje e veja resultados em semanas!
          </p>
          <button className="bg-white text-red-600 hover:bg-gray-100 px-12 py-4 rounded-lg font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
            COMEÇAR MINHA JORNADA 🚀
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">&copy; 2024 Ganhar Massa Muscular. Transforme seu corpo, transforme sua vida.</p>
        </div>
      </footer>
    </div>
  )
}