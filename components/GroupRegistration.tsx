import React, { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  Users, 
  Plus, 
  Minus, 
  Upload, 
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  FileText,
  User as UserIcon
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Alert, AlertDescription } from './ui/alert'
import { Badge } from './ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface GroupRegistrationProps {
  user: User
  onClose: () => void
  onSuccess?: () => void
}

interface GroupMember {
  id: string
  name: string
  passportNumber: string
  nationality: string
  age: number
  gender: 'male' | 'female'
  relationship: string
  phone: string
  email: string
}

interface GroupDetails {
  name: string
  type: 'hajj' | 'umrah'
  leader: string
  totalMembers: number
  arrivalDate: string
  departureDate: string
  accommodation: string
  transportationService: string
  specialRequirements: string
  emergencyContact: string
  hamlaLicense: string
}

export function GroupRegistration({ user, onClose, onSuccess }: GroupRegistrationProps) {
  const [step, setStep] = useState<'details' | 'members' | 'documents' | 'review' | 'success'>('details')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [groupDetails, setGroupDetails] = useState<GroupDetails>({
    name: '',
    type: 'umrah',
    leader: user.user_metadata?.name || '',
    totalMembers: 1,
    arrivalDate: '',
    departureDate: '',
    accommodation: '',
    transportationService: '',
    specialRequirements: '',
    emergencyContact: '',
    hamlaLicense: ''
  })

  const [groupMembers, setGroupMembers] = useState<GroupMember[]>([
    {
      id: '1',
      name: user.user_metadata?.name || '',
      passportNumber: '',
      nationality: 'Saudi Arabia',
      age: 30,
      gender: 'male',
      relationship: 'Self',
      phone: user.phone || '',
      email: user.email || ''
    }
  ])

  const [uploadedDocuments, setUploadedDocuments] = useState<{
    hamlaLicense: File | null
    groupList: File | null
    insuranceCertificate: File | null
  }>({
    hamlaLicense: null,
    groupList: null,
    insuranceCertificate: null
  })

  const addMember = () => {
    if (groupMembers.length < 50) {
      const newMember: GroupMember = {
        id: Date.now().toString(),
        name: '',
        passportNumber: '',
        nationality: '',
        age: 25,
        gender: 'male',
        relationship: '',
        phone: '',
        email: ''
      }
      setGroupMembers([...groupMembers, newMember])
    }
  }

  const removeMember = (id: string) => {
    if (groupMembers.length > 1) {
      setGroupMembers(groupMembers.filter(member => member.id !== id))
    }
  }

  const updateMember = (id: string, field: keyof GroupMember, value: string | number) => {
    setGroupMembers(groupMembers.map(member => 
      member.id === id ? { ...member, [field]: value } : member
    ))
  }

  const handleFileUpload = (type: keyof typeof uploadedDocuments, file: File) => {
    setUploadedDocuments(prev => ({
      ...prev,
      [type]: file
    }))
  }

  const validateGroupDetails = () => {
    const required = ['name', 'arrivalDate', 'departureDate', 'accommodation', 'emergencyContact']
    const missing = required.filter(field => !groupDetails[field as keyof GroupDetails])
    
    if (missing.length > 0) {
      setError(`Please fill in all required fields: ${missing.join(', ')}`)
      return false
    }
    
    if (new Date(groupDetails.arrivalDate) >= new Date(groupDetails.departureDate)) {
      setError('Departure date must be after arrival date')
      return false
    }
    
    return true
  }

  const validateMembers = () => {
    const incomplete = groupMembers.filter(member => 
      !member.name || !member.passportNumber || !member.nationality
    )
    
    if (incomplete.length > 0) {
      setError(`Please complete information for all ${groupMembers.length} members`)
      return false
    }
    
    return true
  }

  const handleSubmitRegistration = async () => {
    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      const registrationData = {
        groupDetails,
        members: groupMembers,
        documents: uploadedDocuments,
        userId: user.id,
        registrationDate: new Date().toISOString()
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/group/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify(registrationData)
        }
      )

      const data = await response.json()

      if (response.ok) {
        setStep('success')
        setTimeout(() => {
          onSuccess?.()
          onClose()
        }, 3000)
      } else {
        setError(data.error || 'Registration failed. Please try again.')
      }
    } catch (error) {
      console.error('Group registration error:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    setError('')
    
    if (step === 'details') {
      if (validateGroupDetails()) {
        setStep('members')
      }
    } else if (step === 'members') {
      if (validateMembers()) {
        setStep('documents')
      }
    } else if (step === 'documents') {
      setStep('review')
    } else if (step === 'review') {
      handleSubmitRegistration()
    }
  }

  const prevStep = () => {
    setError('')
    if (step === 'members') setStep('details')
    else if (step === 'documents') setStep('members')
    else if (step === 'review') setStep('documents')
  }

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Registration Successful!</h3>
            <p className="text-gray-600 mb-4">
              Your group has been successfully registered. You will receive confirmation details via email.
            </p>
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-green-800">
                Group ID: {Math.random().toString(36).substr(2, 10).toUpperCase()}
              </p>
            </div>
            <Button
              onClick={onClose}
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Done
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6" />
              <CardTitle>Group Registration - {groupDetails.type.toUpperCase()}</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {error && (
            <Alert className="border-red-200 bg-red-50 mb-4">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">{error}</AlertDescription>
            </Alert>
          )}

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-6">
            {['details', 'members', 'documents', 'review'].map((stepName, index) => (
              <div key={stepName} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === stepName ? 'bg-purple-600 text-white' : 
                  ['details', 'members', 'documents', 'review'].indexOf(step) > index ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {index + 1}
                </div>
                {index < 3 && (
                  <div className={`h-1 w-16 mx-2 ${
                    ['details', 'members', 'documents', 'review'].indexOf(step) > index ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Group Details */}
          {step === 'details' && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Group Details</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="groupName">Group Name *</Label>
                  <Input
                    id="groupName"
                    value={groupDetails.name}
                    onChange={(e) => setGroupDetails({...groupDetails, name: e.target.value})}
                    placeholder="Enter group name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="groupType">Journey Type *</Label>
                  <Select value={groupDetails.type} onValueChange={(value: 'hajj' | 'umrah') => setGroupDetails({...groupDetails, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="umrah">Umrah</SelectItem>
                      <SelectItem value="hajj">Hajj</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="arrivalDate">Arrival Date *</Label>
                  <Input
                    id="arrivalDate"
                    type="date"
                    value={groupDetails.arrivalDate}
                    onChange={(e) => setGroupDetails({...groupDetails, arrivalDate: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="departureDate">Departure Date *</Label>
                  <Input
                    id="departureDate"
                    type="date"
                    value={groupDetails.departureDate}
                    onChange={(e) => setGroupDetails({...groupDetails, departureDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accommodation">Accommodation *</Label>
                <Input
                  id="accommodation"
                  value={groupDetails.accommodation}
                  onChange={(e) => setGroupDetails({...groupDetails, accommodation: e.target.value})}
                  placeholder="Hotel name and location"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="transportation">Transportation Service</Label>
                <Input
                  id="transportation"
                  value={groupDetails.transportationService}
                  onChange={(e) => setGroupDetails({...groupDetails, transportationService: e.target.value})}
                  placeholder="Transportation company (optional)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact *</Label>
                <Input
                  id="emergencyContact"
                  value={groupDetails.emergencyContact}
                  onChange={(e) => setGroupDetails({...groupDetails, emergencyContact: e.target.value})}
                  placeholder="Emergency contact person and phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hamlaLicense">Hamla License Number</Label>
                <Input
                  id="hamlaLicense"
                  value={groupDetails.hamlaLicense}
                  onChange={(e) => setGroupDetails({...groupDetails, hamlaLicense: e.target.value})}
                  placeholder="Official Hamla license number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialRequirements">Special Requirements</Label>
                <Textarea
                  id="specialRequirements"
                  value={groupDetails.specialRequirements}
                  onChange={(e) => setGroupDetails({...groupDetails, specialRequirements: e.target.value})}
                  placeholder="Any special requirements or notes"
                  rows={3}
                />
              </div>
            </div>
          )}

          {/* Step 2: Group Members */}
          {step === 'members' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Group Members ({groupMembers.length})</h3>
                <Button
                  onClick={addMember}
                  disabled={groupMembers.length >= 50}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Member
                </Button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {groupMembers.map((member, index) => (
                  <Card key={member.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">
                          Member {index + 1} {index === 0 && <Badge variant="secondary">Leader</Badge>}
                        </h4>
                        {index > 0 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeMember(member.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label>Full Name *</Label>
                          <Input
                            value={member.name}
                            onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                            placeholder="Full name"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Passport Number *</Label>
                          <Input
                            value={member.passportNumber}
                            onChange={(e) => updateMember(member.id, 'passportNumber', e.target.value)}
                            placeholder="Passport number"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Nationality *</Label>
                          <Input
                            value={member.nationality}
                            onChange={(e) => updateMember(member.id, 'nationality', e.target.value)}
                            placeholder="Nationality"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Age</Label>
                          <Input
                            type="number"
                            value={member.age}
                            onChange={(e) => updateMember(member.id, 'age', parseInt(e.target.value))}
                            min="1"
                            max="120"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Gender</Label>
                          <Select value={member.gender} onValueChange={(value: 'male' | 'female') => updateMember(member.id, 'gender', value)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Relationship</Label>
                          <Input
                            value={member.relationship}
                            onChange={(e) => updateMember(member.id, 'relationship', e.target.value)}
                            placeholder="Relationship to leader"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Phone</Label>
                          <Input
                            value={member.phone}
                            onChange={(e) => updateMember(member.id, 'phone', e.target.value)}
                            placeholder="Phone number"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Email</Label>
                          <Input
                            type="email"
                            value={member.email}
                            onChange={(e) => updateMember(member.id, 'email', e.target.value)}
                            placeholder="Email address"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Documents */}
          {step === 'documents' && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Required Documents</h3>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-8 w-8 text-gray-400" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">Hamla License</h4>
                      <p className="text-sm text-gray-600">Official Hamla license certificate</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-8 w-8 text-gray-400" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">Group Member List</h4>
                      <p className="text-sm text-gray-600">Complete list of all group members</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-8 w-8 text-gray-400" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">Insurance Certificate</h4>
                      <p className="text-sm text-gray-600">Group travel insurance certificate</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Document Requirements:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• All documents must be in PDF format</li>
                  <li>• Maximum file size: 10MB per document</li>
                  <li>• Documents must be clear and readable</li>
                  <li>• Arabic documents should include English translation</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 'review' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Review Registration</h3>
              
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Group Information</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-600">Group Name:</span>
                        <span className="ml-2 font-medium">{groupDetails.name}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <span className="ml-2 font-medium">{groupDetails.type.toUpperCase()}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Members:</span>
                        <span className="ml-2 font-medium">{groupMembers.length}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Duration:</span>
                        <span className="ml-2 font-medium">{groupDetails.arrivalDate} to {groupDetails.departureDate}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Group Members</h4>
                    <div className="space-y-2">
                      {groupMembers.map((member, index) => (
                        <div key={member.id} className="flex items-center justify-between text-sm">
                          <span>{member.name} ({member.passportNumber})</span>
                          <Badge variant="secondary">{member.relationship}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-900 mb-2">Important Notice:</h4>
                <p className="text-sm text-yellow-800">
                  By submitting this registration, you confirm that all information provided is accurate and complete. 
                  You agree to comply with all regulations and requirements for group pilgrimages.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={step === 'details'}
            >
              Previous
            </Button>
            
            <Button
              onClick={nextStep}
              disabled={loading}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                step === 'review' ? 'Submit Registration' : 'Next'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}