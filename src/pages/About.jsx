import { Users, Award, Globe, Heart, Target, Lightbulb } from 'lucide-react'

const About = () => {
  const stats = [
    { number: '100%', label: 'React Components' },
    { number: '8+', label: 'Pages Built' },
    { number: '3+', label: 'Months Learning' },
    { number: '1', label: 'Passionate Developer' }
  ]

  const values = [
    {
      icon: Target,
      title: 'Learning Goal',
      description: 'To master modern frontend development technologies and build impressive portfolio projects that showcase my growing skills in React, JavaScript, and web development.'
    },
    {
      icon: Heart,
      title: 'Passion for Code',
      description: 'I believe in clean, maintainable code and user-centered design. Every component is built with attention to detail and a desire to create amazing user experiences.'
    },
    {
      icon: Lightbulb,
      title: 'Continuous Growth',
      description: 'I continuously learn new technologies, improve my coding skills, and stay updated with the latest trends in frontend development and web technologies.'
    }
  ]

  const skills = [
    {
      name: 'React Development',
      level: 'Learning',
      description: 'Building interactive user interfaces with React hooks and components'
    },
    {
      name: 'JavaScript ES6+',
      level: 'Intermediate',
      description: 'Modern JavaScript features, async programming, and DOM manipulation'
    },
    {
      name: 'Tailwind CSS',
      level: 'Learning',
      description: 'Utility-first CSS framework for rapid UI development'
    },
    {
      name: 'Git & GitHub',
      level: 'Learning',
      description: 'Version control and collaborative development workflows'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About This Project
            </h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              A portfolio e-commerce website built by Shoplift., an aspiring frontend developer. 
              This project demonstrates modern React development skills and passion for web technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and help us create the best possible experience for our customers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

        {/* Skills Section */}
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">My Skills</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Technologies and skills I'm learning and using to build this portfolio project.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skills.map((skill, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-600">{skill.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{skill.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{skill.level}</p>
                  <p className="text-gray-600 text-sm">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Project Features */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              This portfolio project demonstrates various frontend development skills and modern web technologies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Modern React</h3>
              <p className="text-gray-600 text-sm">Built with React 18, hooks, and modern JavaScript</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Responsive Design</h3>
              <p className="text-gray-600 text-sm">Mobile-first approach with Tailwind CSS</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">State Management</h3>
              <p className="text-gray-600 text-sm">Context API for cart and product management</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">User Experience</h3>
              <p className="text-gray-600 text-sm">Intuitive navigation and smooth interactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Explore the Project</h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Check out the features and functionality I've built. This project showcases my frontend development skills.
          </p>
          <div className="space-x-4">
            <a href="/products" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              View Products
            </a>
            <a href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
