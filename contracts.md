# API Contracts & Integration Plan

## Current Frontend Implementation (Mock Data)

### Mock Data Location
- **File**: `/app/frontend/src/mock.js`
- **Contains**: All static data for projects, testimonials, services, case studies, studio info, and process steps

### Mock Data Structure

#### 1. Projects (`projects`)
```javascript
{
  id: number,
  title: string,
  category: string, // 'Modern', 'Residential', 'Minimal', 'Commercial'
  location: string,
  image: string (URL),
  description: string
}
```

#### 2. Testimonials (`testimonials`)
```javascript
{
  id: number,
  name: string,
  role: string,
  image: string (URL),
  quote: string,
  rating: number
}
```

#### 3. Services (`services`)
```javascript
{
  id: number,
  title: string, // 'Interior Design', 'Architecture', etc.
  description: string,
  image: string (URL)
}
```

#### 4. Case Study (`caseStudy`)
```javascript
{
  id: number,
  title: string,
  location: string,
  area: string,
  year: string,
  client: string,
  description: string,
  images: string[] (URLs),
  beforeImage: string (URL),
  afterImage: string (URL),
  materials: string[],
  videoUrl: string
}
```

#### 5. Contact Form (localStorage)
```javascript
{
  name: string,
  email: string,
  phone: string,
  serviceType: string,
  budget: string,
  message: string,
  submittedAt: string (ISO date)
}
```

---

## Backend API Endpoints to Implement

### 1. Contact Form Submission
**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "serviceType": "string",
  "budget": "string",
  "message": "string"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Thank you for contacting us! We'll be in touch soon.",
  "id": "string"
}
```

**Database Model**: `ContactSubmission`
- name: str
- email: str (required, validated)
- phone: str (optional)
- serviceType: str (required)
- budget: str (optional)
- message: str (required)
- submittedAt: datetime
- status: str (default: "new")

---

### 2. Projects API (Optional - for future admin panel)
**Endpoint**: `GET /api/projects`

**Response**:
```json
[
  {
    "id": "string",
    "title": "string",
    "category": "string",
    "location": "string",
    "image": "string",
    "description": "string"
  }
]
```

**Endpoint**: `GET /api/projects/:id`

**Response**:
```json
{
  "id": "string",
  "title": "string",
  "location": "string",
  "area": "string",
  "year": "string",
  "client": "string",
  "description": "string",
  "images": ["string"],
  "beforeImage": "string",
  "afterImage": "string",
  "materials": ["string"],
  "videoUrl": "string"
}
```

---

## Frontend-Backend Integration Plan

### Phase 1: Contact Form (Priority)
1. **Remove mock**: Update `ContactSection.jsx`
   - Remove localStorage mock
   - Add axios call to `POST /api/contact`
   - Add proper error handling
   - Add loading state during submission

2. **Changes needed**:
   ```javascript
   // In ContactSection.jsx
   const handleSubmit = async (e) => {
     e.preventDefault();
     setIsLoading(true);
     
     try {
       const response = await axios.post(`${API}/contact`, formData);
       toast.success(response.data.message);
       // Reset form
     } catch (error) {
       toast.error('Failed to submit. Please try again.');
     } finally {
       setIsLoading(false);
     }
   };
   ```

### Phase 2: Projects Management (Optional)
- Add admin routes for CRUD operations
- Integrate with frontend project listing
- Add image upload functionality

---

## Implementation Notes

### Current Mock Usage
- **HomePage**: Uses mock data for all sections (no backend calls)
- **CaseStudyPage**: Uses static mock data for project details
- **ContactSection**: Stores data in localStorage

### Backend Integration Steps
1. Create MongoDB models for ContactSubmission
2. Implement POST /api/contact endpoint with validation
3. Update ContactSection.jsx to use real API
4. Test form submission and error handling
5. Add email notification (optional)

### File Upload Handling
If implementing file uploads for floor plans:
- Use multipart/form-data
- Store files in cloud storage (S3, CloudFlare, etc.)
- Save file URL in database
- Add file size/type validation

---

## Testing Checklist

### Contact Form
- [ ] Form validation (required fields)
- [ ] Email format validation
- [ ] Successful submission
- [ ] Error handling
- [ ] Toast notifications
- [ ] Form reset after submission
- [ ] Loading states

### Projects (if implemented)
- [ ] Fetch all projects
- [ ] Fetch single project by ID
- [ ] Category filtering
- [ ] 404 handling for invalid project IDs
