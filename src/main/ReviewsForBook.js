import Review from "./component/Review";

export default function ReviewsForBook({book, setBook, navigation, setUser, nav}) {
    // Get reviews for book
    // display them 
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const has_fetched = useRef(false); // Fixes useEffect firing twice, should only be an issue in development

    const getPosts = async () => {
        if(loading || !hasMore || has_fetched.current) return;

        setLoading(true);
        has_fetched.current = true;

        const seenPosts = posts.map(p => p.id);

        if (book === null) {
            navigation("Book")
        }

        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/i/${book.isbn}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': 'Silas',
                'AuthToken': 'efad92fc-6161-4025-8f99-b414452b888f',
            },
            body: JSON.stringify({
                'seen':seenPosts,
            })
        })
        .then(async resp => {
            if(resp.ok) {
                const data = await resp.json();

                if(data.reviews.length > 0) {
                    setPosts(prevPosts => {
                        const new_posts = [...prevPosts, ...data.reviews]; 
                        return new_posts;
                    });
                
                    if(data.reviews.length < 20) {
                        setHasMore(false);
                    }
                } 
                
                else{
                    setHasMore(false);
                }
            } 
            
            else {
                console.log(resp.status);
                console.log(resp);
            }
        })
        .finally(() => {
            setLoading(false);
        });
    }

    useEffect(() => {
        getPosts();
    }, []);


    return(
        <View>
            <View style={styles.backContainer}>
                <Pressable onPress={() => {
                    navigation("Book");
                    }}>
                    <Text style={[gs.header, styles.back]}>
                        <Icon.Close />
                    </Text>
                </Pressable>
            </View>
            <Text style={[gs.header, styles.label]}>{book.title}</Text>
            <Text style={[gs.header, styles.label]}>{book.author}</Text>
            <FlatList
                    data={posts}
                    renderItem={({ item }) => <Review review={item} setUser={setUser} setVersion={setVersion} setBook={setBook} setShowNav={nav} />}
                    keyExtractor={(item) => item.id.toString()}
                    onEndReached={getPosts}
                    onEndReachedThreshold={0.5}
                    contentContainerStyle={styles.feed}
                    ListFooterComponent={loading && <Text style={[gs.text,gs.header]}>Loading more posts...</Text>}
            />
        </View>
    );

    
}