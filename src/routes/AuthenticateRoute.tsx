import api from '@/api';
import withErrorBoundary from '@/HOC/withErrorBoundary';
import { useAuth } from '@/hooks/useAuth';
import React, { Suspense } from 'react'
import { Navigate } from 'react-router-dom';


function AuthenticateRoute({
  children
}:{
  children: React.ReactNode;
}) {
  // Use the useAuth hook to get the authentication state.
  const auth = useAuth(api.auth)

  /**
   * useEffect that scrolls the window to the top corner of the page when the children of the component changes.
   * @param {Object} props.children - the children of the component
   */
  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [children])
  if (auth.isAuthenticated) {
    // If the user is authenticated, render the children within a MainLayout component.
    return (
      <>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </>
    )
  } else {
    // If the user is not authenticated, navigate to the auth route and pass the current pathname as state.
    return (
      <>
        <Navigate
          to={`/?redirect=${window.location.pathname}`}
          state={{ path: location.pathname }}
        />
      </>
    )
  }
}



/**
 * The main layout for the application.
 *
 * @param {Object} props - The props for the layout.
 * @param {React.ReactElement} props.children - The children to render within the layout.
 *
 * @returns {React.ReactElement} The main layout.
 */
const MainLayout = React.memo((props: { children: React.ReactNode }) => {
  const children = React.useMemo(() => props.children, [props.children])
  // TODO: Try to Bring Common Header to here
  return (
    <>
      <div>
        {children}
      </div>
    </>
  )
})
export default withErrorBoundary(
  AuthenticateRoute,
  MainLayout,
  async (error, info) => {
    const obj = {
      Error: `${error}`,
      Context: `${JSON.stringify(info)}`,
      URL: `${window.location.href}`,
    }
    console.error('ErrorBoundary caught an error:', obj);
    // Example of how to log the error to an external service
    // api.loggerService.addLogger(obj)
  }
)