import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import {
    getCommentsByPostId,
    getPostDetail,
    getUserDetail,
} from "./services/api";

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      getCommentsData();
    }
  }, [id]);

  const getUserData = () => {
    getUserDetail(Number(userId))
      .then((res) => {
        if (res.status === 200) {
          setUser(res.data);
          console.log(res.data);
        }
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id))
      .then((res) => {
        if (res.status === 200) {
          setPost(res.data);
          console.log(res.data);
        }
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  const getCommentsData = () => {
    getCommentsByPostId(Number(id))
      .then((res) => {
        if (res.status === 200) {
          setComments(res.data);
          console.log("Comments:", res.data);
        }
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.postContainer}>
        <Text style={styles.postTitle}>{post?.title}</Text>
        <Text style={styles.postBody}>{post?.body}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Post Created By</Text>
        <Text style={styles.userInfo}>Name: {user?.name}</Text>
        <Text style={styles.userInfo}>Email: {user?.email}</Text>
      </View>

      {/* Comments Section */}
      <View style={styles.commentsContainer}>
        <Text style={styles.commentsTitle}>Comments ({comments.length})</Text>

        {comments.map((comment) => (
          <View key={comment.id} style={styles.commentCard}>
            <Text style={styles.commentName}>{comment.name}</Text>
            <Text style={styles.commentEmail}>By: {comment.email}</Text>
            <Text style={styles.commentBody}>{comment.body}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  postContainer: {
    backgroundColor: "#fff",
    padding: 16,
    margin: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postTitle: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 12,
    color: "#333",
  },
  postBody: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  userInfo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  commentsContainer: {
    padding: 10,
  },
  commentsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
    paddingHorizontal: 6,
  },
  commentCard: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#007AFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  commentName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  commentEmail: {
    fontSize: 12,
    color: "#007AFF",
    marginBottom: 8,
  },
  commentBody: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});
