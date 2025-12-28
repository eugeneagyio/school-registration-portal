import { useState } from 'react'

export default function App() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    plan: '',
    schoolName: '',
    schoolEmail: '',
    adminName: '',
    adminEmail: '',
    adminPassword: '',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePlanSelect = (plan) => {
    setFormData(prev => ({ ...prev, plan }))
    setStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Registration submitted! Check console for details.')
  }

  const plans = [
    { id: 'basic', name: 'Basic', price: '', features: ['Up to 100 students', 'Basic reporting', 'Email support'] },
    { id: 'pro', name: 'Professional', price: '/mo', features: ['Up to 1000 students', 'Advanced analytics', 'Priority support'] },
    { id: 'enterprise', name: 'Enterprise', price: 'Custom', features: ['Unlimited students', 'Custom features', '24/7 support'] },
  ]

  const progressClass1 = step >= 1 ? 'progress-step active' : 'progress-step'
  const progressClass2 = step >= 2 ? 'progress-step active' : 'progress-step'
  const progressClass3 = step >= 3 ? 'progress-step active' : 'progress-step'

  return (
    <div className="container">
      <div className="header">
        <h1>School Registration Portal</h1>
        <p>Get your school management system up and running in minutes</p>
      </div>

      <div className="progress">
        <div className={progressClass1}>1</div>
        <div className={progressClass2}>2</div>
        <div className={progressClass3}>3</div>
      </div>

      {step === 1 && (
        <div className="grid">
          {plans.map(plan => (
            <div key={plan.id} className="card" onClick={() => handlePlanSelect(plan.id)}>
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="form-container">
          <h2>School Information</h2>
          <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
            <div className="form-group">
              <label>School Name *</label>
              <input type="text" name="schoolName" value={formData.schoolName} onChange={handleInputChange} required placeholder="Enter school name" />
            </div>
            <div className="form-group">
              <label>School Email *</label>
              <input type="email" name="schoolEmail" value={formData.schoolEmail} onChange={handleInputChange} required placeholder="Enter school email" />
            </div>
            <div className="button-group">
              <button type="button" className="btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button type="submit" className="btn-primary">Next</button>
            </div>
          </form>
        </div>
      )}

      {step === 3 && (
        <div className="form-container">
          <h2>Admin Account</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Admin Name *</label>
              <input type="text" name="adminName" value={formData.adminName} onChange={handleInputChange} required placeholder="Enter admin name" />
            </div>
            <div className="form-group">
              <label>Admin Email *</label>
              <input type="email" name="adminEmail" value={formData.adminEmail} onChange={handleInputChange} required placeholder="Enter admin email" />
            </div>
            <div className="form-group">
              <label>Password *</label>
              <input type="password" name="adminPassword" value={formData.adminPassword} onChange={handleInputChange} required placeholder="Enter password" />
            </div>
            <div className="button-group">
              <button type="button" className="btn-secondary" onClick={() => setStep(2)}>Back</button>
              <button type="submit" className="btn-primary">Complete Registration</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
