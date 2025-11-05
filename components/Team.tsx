import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

export default function Team() {
  const team = [
    {
      name: 'Петров Алексей',
      position: 'Старший механик',
      experience: '12 лет опыта',
      specialization: 'Диагностика и ремонт двигателей',
    },
    {
      name: 'Сидоров Борис',
      position: 'Механик',
      experience: '8 лет опыта',
      specialization: 'Ходовая часть и подвеска',
    },
    {
      name: 'Козлов Владимир',
      position: 'Механик',
      experience: '10 лет опыта',
      specialization: 'Электрика и электроника',
    }
  ]

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Наша команда
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Профессиональные мастера с многолетним опытом работы
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6 mx-auto flex items-center justify-center text-white text-3xl font-bold">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">
                {member.name}
              </h3>
              <p className="text-gray-600 text-center mb-4">{member.position}</p>
              <div className="flex items-center justify-center gap-2 text-blue-600 mb-3">
                <Award className="w-4 h-4" />
                <span className="font-semibold">{member.experience}</span>
              </div>
              <p className="text-gray-600 text-center text-sm">
                {member.specialization}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
