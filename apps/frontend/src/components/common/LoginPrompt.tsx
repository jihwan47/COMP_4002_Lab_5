import { SignInButton } from "@clerk/react";
import styles from "../features/Features.module.css"

export function LoginPrompt() {
    return (
        <section className={styles.input}>
            <p>Please sign in to access the employee directory.</p>
            <SignInButton mode="modal">
                <button>Sign In</button>
            </SignInButton>
        </section>
    );
}