
# Ring-LWE Secure Image Encryption Platform

An educational web application demonstrating Ring-LWE-style key exchange and secure image encryption using HKDF-SHA256 and AES-256-GCM.

## Project Features

- Ring-LWE-style key generation and key exchange
- HKDF-SHA256 shared-secret key derivation
- AES-256-GCM image encryption and decryption
- Image integrity verification
- One-bit shared-secret mismatch simulation
- Image comparison using SHA-256
- React-based web dashboard
- Python FastAPI backend

## Technologies Used

**Frontend**
- React
- Vite
- Tailwind CSS

**Backend**
- Python
- FastAPI
- Uvicorn
- NumPy
- Pillow
- Cryptography

## Project Structure

```text
Ring_LWE_Image_Encryption_Project/
│
├── backend/
│   ├── app.py
│   ├── crypto_service.py
│   └── __init__.py
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── outputs/
├── requirements.txt
├── ring_lwe_image_encryption.py
├── compare_images.py
├── verify_images.py
├── start_platform.ps1
├── README.md
└── .gitignore
```

## Requirements

- Python 3.10 or newer
- Node.js and npm
- VS Code (recommended)

## Installation and Execution

### 1. Download or clone the repository

Open the project folder in VS Code.

### 2. Install backend dependencies

Open a terminal in the project root:

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 3. Start the backend

```powershell
.venv\Scripts\python.exe -m uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

Backend address: http://127.0.0.1:8000

### 4. Install frontend dependencies

Open a second terminal:

```powershell
cd frontend
npm install
```

### 5. Start the frontend

```powershell
npm run dev
```

Open the local Vite address shown in the terminal, normally:

http://localhost:5173/

## Standalone Python Demonstration

The project also includes a separate educational Python implementation.

Install the required dependencies and run:

```powershell
python ring_lwe_image_encryption.py sample.jpg
```

Replace `sample.jpg` with your own test image.

## Security and Academic Note

This project is an educational implementation for demonstrating cryptographic concepts. It is not a standardized or production-certified post-quantum cryptographic implementation.

AES-GCM authentication rejects modified keys or invalid authentication tags. The static-noise image is a separate visual demonstration, not the output of failed authenticated decryption.

## Future Enhancements

- Integration with standardized ML-KEM (FIPS 203)
- Improved key management
- Additional cryptographic testing
- Performance evaluation
- Enhanced user interface
