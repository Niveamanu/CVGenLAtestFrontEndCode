import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./Login.module.scss";
import login from "../assets/logo.svg";
import mslogo from "../assets/ms.svg";
import { 
  pageTransitions, 
  staggerItem, 
  buttonHover, 
  formFieldFocus,
  slideDownCard,
  cardStagger,
  enhancedStaggerItem
} from "../utils/animations";

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Mock login handler
  const onSubmit = () => {
    // Simulate login
    setTimeout(() => {
      navigate("/dashboard");
    }, 500);
  };

  const handleMicrosoftLogin = () => {
    // Simulate MS login
    setTimeout(() => {
      navigate("/dashboard");
    }, 500);
  };

  return (
    <motion.div 
      className={styles.loginPage}
      initial={pageTransitions.initial}
      animate={pageTransitions.animate}
      exit={pageTransitions.exit}
      transition={pageTransitions.transition}
    >
      <motion.div 
        className={styles.loginContainer}
        initial={slideDownCard.initial}
        animate={slideDownCard.animate}
        transition={slideDownCard.transition}
      >
        <motion.div
          variants={cardStagger}
          initial="initial"
          animate="animate"
          className="w-100 d-flex flex-column justify-content-center align-items-center"
        >
          <motion.img 
            src={login} 
            alt="Flourish Research" 
            className={styles.logo}
            variants={enhancedStaggerItem}
          />
          <motion.div 
            className={styles.loginTitle}
            variants={enhancedStaggerItem}
          >
            Login
          </motion.div>
          <motion.div 
            className={styles.loginSubtitle}
            variants={enhancedStaggerItem}
          >
            Welcome back! Please login to your account
          </motion.div>
          <motion.form 
            onSubmit={handleSubmit(onSubmit)} 
            className={styles.loginForm}
            variants={enhancedStaggerItem}
          >
          <motion.div className="mb-3" variants={enhancedStaggerItem}>
            <label htmlFor="username" className="form-label">Username</label>
            <motion.input
              type="text"
              className={"form-control "+ styles.formControl}
              id="username"
              placeholder="Enter Username"
              {...register("username", { required: true })}
              {...formFieldFocus}
            />
            {errors.username && <span className="text-danger">Username is required</span>}
          </motion.div>
          <motion.div className="mb-3" variants={enhancedStaggerItem}>
            <label htmlFor="password" className="form-label">Password</label>
            <motion.input
              type="password"
              className={"form-control "+ styles.formControl}
              id="password"
              placeholder="Enter Password"
              {...register("password", { required: true })}
              {...formFieldFocus}
            />
            {errors.password && <span className="text-danger">Password is required</span>}
          </motion.div>
          <motion.div 
            className="d-flex justify-content-between align-items-center mb-2"
            variants={enhancedStaggerItem}
          >
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="remember"
                {...register("remember")}
              />
              <label className="form-check-label" htmlFor="remember">Remember me</label>
            </div>
            <span className={styles.forgot}>Forgot Password?</span>
          </motion.div>
          <motion.button 
            type="submit" 
            className="btn btn-dark w-100 text-white" 
            style={{
              height: '50px',
              fontSize: '1rem', 
              fontWeight: 600,
            }}
            variants={enhancedStaggerItem}
            {...buttonHover}
          >
            Login
          </motion.button>
        </motion.form>
        <motion.div 
          className={styles.divider}
          variants={enhancedStaggerItem}
        ></motion.div>
        <motion.div 
          className={styles.loginWith}
          variants={enhancedStaggerItem}
        >
          Login with
        </motion.div>
        <motion.button 
          className={styles.microsoftBtn} 
          type="button" 
          onClick={handleMicrosoftLogin}
          variants={enhancedStaggerItem}
          {...buttonHover}
        >
          <img src={mslogo} alt="Microsoft" height={20} />
          Microsoft
        </motion.button>
        </motion.div>
      </motion.div>
      <motion.div 
        className={styles.rightPanel + " d-none d-md-flex flex-column justify-content-center align-items-center"} 
        style={{ color: '#fff', textAlign: 'center', paddingLeft: '2rem'}}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <motion.h2 
          style={{fontWeight: 700, fontSize: '2rem', marginBottom: '1rem'}}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Create your professional CV
        </motion.h2>
        <motion.p 
          style={{fontSize: '1.2rem', maxWidth: 400}}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          Professional branded CV tailored to showcase the doctor's strengths and career goals
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
