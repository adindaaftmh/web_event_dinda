import { BrowserRouter, Routes, Route } from "react-router-dom";

// Simple components without external dependencies
function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#1f2937',
      color: 'white',
      padding: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{fontSize: '1.5rem', fontWeight: 'bold'}}>
          Web Event Dinda
        </div>
        <div style={{display: 'flex', gap: '1rem'}}>
          <a href="/" style={{color: 'white', textDecoration: 'none'}}>Home</a>
          <a href="/login" style={{color: 'white', textDecoration: 'none'}}>Login</a>
          <a href="/register" style={{
            color: 'white',
            textDecoration: 'none',
            backgroundColor: '#3b82f6',
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem'
          }}>Register</a>
        </div>
      </div>
    </nav>
  );
}

function EventList() {
  return (
    <div style={{padding: '2rem'}}>
      <div style={{marginBottom: '2rem'}}>
        <h1 style={{fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem'}}>
          Daftar Kegiatan
        </h1>
        <p style={{color: '#6b7280'}}>Temukan dan daftar ke berbagai kegiatan menarik</p>
      </div>
      <div style={{textAlign: 'center', padding: '2rem'}}>
        <p style={{color: '#9ca3af'}}>Belum ada kegiatan tersedia</p>
      </div>
    </div>
  );
}

function Login() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Modern Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
        borderRadius: '50%',
        opacity: 0.1,
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '200px',
        height: '200px',
        background: 'linear-gradient(45deg, #45b7d1, #96ceb4)',
        borderRadius: '50%',
        opacity: 0.15,
        filter: 'blur(30px)',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>

      <div style={{
        position: 'absolute',
        top: '60%',
        left: '70%',
        width: '150px',
        height: '150px',
        background: 'linear-gradient(45deg, #f093fb, #f5576c)',
        borderRadius: '50%',
        opacity: 0.12,
        filter: 'blur(25px)',
        animation: 'float 7s ease-in-out infinite'
      }}></div>

      {/* Main Login Card */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(25px)',
        borderRadius: '24px',
        padding: '2.5rem 3rem',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Modern Logo */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
            position: 'relative'
          }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              backgroundColor: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '16px',
                height: '16px',
                borderRadius: '4px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              }}></div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
          <h1 style={{
            fontSize: '1.75rem',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Welcome Back
          </h1>
          <p style={{
            color: '#64748b',
            fontSize: '0.95rem',
            margin: 0
          }}>
            Sign in to continue to your account
          </p>
        </div>

        {/* Form */}
        <form style={{display: 'flex', flexDirection: 'column', gap: '1.25rem'}}>
          <div style={{position: 'relative'}}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                fontSize: '1rem',
                color: '#1e293b',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{position: 'relative'}}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                fontSize: '1rem',
                color: '#1e293b',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '0.875rem',
              color: '#64748b',
              cursor: 'pointer',
              gap: '0.5rem'
            }}>
              <input
                type="checkbox"
                style={{
                  accentColor: '#667eea',
                  width: '16px',
                  height: '16px'
                }}
              />
              Remember me
            </label>
            <a href="#" style={{
              fontSize: '0.875rem',
              color: '#667eea',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'color 0.2s ease'
            }}>
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: '700',
              padding: '1rem',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              marginTop: '0.5rem',
              boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
            }}
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          margin: '1.5rem 0',
          color: '#94a3b8'
        }}>
          <div style={{flex: 1, height: '1px', backgroundColor: '#e2e8f0'}}></div>
          <span style={{padding: '0 1rem', fontSize: '0.875rem', fontWeight: '500'}}>or continue with</span>
          <div style={{flex: 1, height: '1px', backgroundColor: '#e2e8f0'}}></div>
        </div>

        {/* Social Login Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginBottom: '1.5rem'
        }}>
          <button style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            border: '2px solid #e2e8f0',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
          }}
          onMouseOver={(e) => {
            e.target.style.borderColor = '#1877f2';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 20px rgba(24, 119, 242, 0.2)';
          }}
          onMouseOut={(e) => {
            e.target.style.borderColor = '#e2e8f0';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#1877f2',
              borderRadius: '4px'
            }}></div>
          </button>
          
          <button style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            border: '2px solid #e2e8f0',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
          }}
          onMouseOver={(e) => {
            e.target.style.borderColor = '#ea4335';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 20px rgba(234, 67, 53, 0.2)';
          }}
          onMouseOut={(e) => {
            e.target.style.borderColor = '#e2e8f0';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: 'linear-gradient(45deg, #ea4335, #fbbc05, #34a853, #4285f4)',
              borderRadius: '50%'
            }}></div>
          </button>
        </div>

        {/* Sign Up Link */}
        <p style={{
          textAlign: 'center',
          fontSize: '0.875rem',
          color: '#64748b',
          marginBottom: '0'
        }}>
          Don't have an account?{' '}
          <a href="/register" style={{
            color: '#667eea',
            fontWeight: '700',
            textDecoration: 'none',
            transition: 'color 0.2s ease'
          }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

function Register() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Modern Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '15%',
        width: '250px',
        height: '250px',
        background: 'linear-gradient(45deg, #ff9a9e, #fecfef)',
        borderRadius: '50%',
        opacity: 0.12,
        filter: 'blur(35px)',
        animation: 'float 7s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '10%',
        width: '180px',
        height: '180px',
        background: 'linear-gradient(45deg, #a8edea, #fed6e3)',
        borderRadius: '50%',
        opacity: 0.15,
        filter: 'blur(28px)',
        animation: 'float 9s ease-in-out infinite reverse'
      }}></div>

      <div style={{
        position: 'absolute',
        top: '70%',
        right: '70%',
        width: '120px',
        height: '120px',
        background: 'linear-gradient(45deg, #ffecd2, #fcb69f)',
        borderRadius: '50%',
        opacity: 0.1,
        filter: 'blur(20px)',
        animation: 'float 6s ease-in-out infinite'
      }}></div>

      {/* Main Register Card */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(25px)',
        borderRadius: '24px',
        padding: '2.5rem 3rem',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Logo Circle */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 12px 24px rgba(102, 126, 234, 0.3)',
            position: 'relative'
          }}>
            <span style={{
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: '800'
            }}>
              E
            </span>
          </div>
        </div>

        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 0.5rem 0',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            Create Account
          </h1>
          <p style={{
            color: '#64748b',
            fontSize: '0.95rem',
            margin: 0
          }}>
            Join us to discover amazing events
          </p>
        </div>

        {/* Form */}
        <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          <div style={{position: 'relative'}}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                fontSize: '1rem',
                color: '#1e293b',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{position: 'relative'}}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                fontSize: '1rem',
                color: '#1e293b',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{position: 'relative'}}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                fontSize: '1rem',
                color: '#1e293b',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{position: 'relative'}}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                fontSize: '1rem',
                color: '#1e293b',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Terms Agreement */}
          <div style={{
            marginTop: '0.125rem'
          }}>
            <label style={{
              display: 'flex',
              alignItems: 'flex-start',
              fontSize: '0.75rem',
              color: '#6b5b47',
              cursor: 'pointer',
              gap: '0.25rem'
            }}>
              <input
                type="checkbox"
                style={{
                  marginTop: '0.125rem',
                  accentColor: '#d4af37'
                }}
              />
              <span>
                I agree to the{' '}
                <a href="#" style={{color: '#8b6914', textDecoration: 'none', fontWeight: '500'}}>
                  Terms of Service
                </a>
                {' '}and{' '}
                <a href="#" style={{color: '#8b6914', textDecoration: 'none', fontWeight: '500'}}>
                  Privacy Policy
                </a>
              </span>
            </label>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #d4af37 0%, #b8860b 100%)',
              color: 'white',
              fontWeight: '600',
              padding: '0.75rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              marginTop: '0.25rem',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 6px 16px rgba(212, 175, 55, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.3)';
            }}
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          margin: '0.875rem 0',
          color: '#9ca3af'
        }}>
          <div style={{flex: 1, height: '1px', backgroundColor: '#e5e7eb'}}></div>
          <span style={{padding: '0 0.625rem', fontSize: '0.75rem'}}>or connect with</span>
          <div style={{flex: 1, height: '1px', backgroundColor: '#e5e7eb'}}></div>
        </div>

        {/* Social Login Buttons */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          justifyContent: 'center',
          marginBottom: '0.875rem'
        }}>
          <button style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '2px solid #e5e7eb',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              width: '16px',
              height: '16px',
              backgroundColor: '#1877f2',
              borderRadius: '2px'
            }}></div>
          </button>
          
          <button style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '2px solid #e5e7eb',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              width: '16px',
              height: '16px',
              background: 'linear-gradient(45deg, #ea4335, #fbbc05, #34a853, #4285f4)',
              borderRadius: '50%'
            }}></div>
          </button>
        </div>

        {/* Sign In Link */}
        <p style={{
          textAlign: 'center',
          fontSize: '0.75rem',
          color: '#6b7280',
          marginBottom: '0'
        }}>
          Already have an account?{' '}
          <a href="/login" style={{
            color: '#8b6914',
            fontWeight: '600',
            textDecoration: 'none'
          }}>
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar/>
        <Routes>
          <Route path="/" element={<EventList/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}
