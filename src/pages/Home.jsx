import { Container, PostCard } from '../components'
import React from 'react'
import service from "../appwrite/configure"
import { useState, useEffect } from 'react'

const Home = () => {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        service.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    if (posts.length === 0) {
        return (
            <div className='w-full py-16 mt-4 text-center'>
                <Container>
                    <div className="flex flex-wrap justify-center">
                        <div className="p-4 w-full md:w-1/2 lg:w-1/3">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 hover:text-gray-500 transition-colors duration-300">
                                Login to read posts
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className='w-full py-12 bg-gray-50'>
            <Container>
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    Latest Posts
                </h2>
                <div className='flex flex-wrap -m-3'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-3 w-full sm:w-1/2 lg:w-1/4'>
                            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                                <PostCard {...post} />
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
