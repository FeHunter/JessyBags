import { useEffect } from "react";
import style from "./AboutMe.module.css";
import { Footer } from "../../../components/Footer/Footer";
import { Header } from "../../../components/Header/Header";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";
import { AboutContent } from "./AboutContent";
import { useCachedResource } from "../../../services/reactQuery/useCachedResource";

export function AboutMe() {

    // CACHE CONTROL
    const { data: posts, error: posts_error, isLoading: post_loading } = useCachedResource('get_about_me_posts')

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <article className={style.container}>
                    {posts && posts.map((post, i) => {
                        const isReverse = i % 2 !== 0 && true || false
                        return <AboutContent key={`about_me_post_${i}`} content={post} reverse={isReverse} />
                    })}
                </article>
            }
            footer={ <Footer />}
        />
    );
}
