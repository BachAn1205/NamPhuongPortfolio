export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  content: string[];
  coverImage: string;
  isPending?: boolean;
}

export const posts: Post[] = [
  {
    id: "post-1",
    slug: "historical-memory-and-urban-routines",
    title: "Historical Memory and Everyday Urban Routines in Hanoi",
    excerpt: "Báo cáo nghiên cứu về sự kết nối giữa ký ức lịch sử, không gian đô thị và bản sắc người trẻ tại Hà Nội.",
    publishedAt: "2026",
    readTime: "Đang cập nhật",
    category: "Historical Inquiry",
    author: {
      name: "Đỗ Vũ Nam Phương",
      role: "History-Specialized Student",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    },
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    isPending: true,
    content: [
      "Đang chờ bổ sung thông tin.",
      "(Chờ bổ sung báo cáo / nghiên cứu sau theo tài liệu gốc)"
    ]
  },
  {
    id: "post-2",
    slug: "peer-led-education-dynamics",
    title: "Peer-Led Educational Mentorship: Bridging High-Stakes Exam Transitions",
    excerpt: "Ghi chép và nghiên cứu về mô hình cộng đồng học tập đồng đẳng hỗ trợ học sinh lớp 9 ôn thi vào lớp 10 chuyên.",
    publishedAt: "2025",
    readTime: "Đang cập nhật",
    category: "Social Sciences & Education",
    author: {
      name: "Đỗ Vũ Nam Phương",
      role: "Head of Speakers Dept, HSHK",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    },
    coverImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
    isPending: true,
    content: [
      "Đang chờ bổ sung thông tin.",
      "(Chờ bổ sung báo cáo / nghiên cứu sau theo tài liệu gốc)"
    ]
  }
];
