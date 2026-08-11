import React, { useMemo, useState } from "react";
import {
    Box,
    Container,
    Typography,
    TextField,
    InputAdornment,
    FormControl,
    Select,
    MenuItem,
    Button,
    Chip,
    Pagination,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

import { useNavigate } from "react-router-dom";


const Blog = () => {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("latest");
    const [page, setPage] = useState(1);

    const blogsPerPage = 6;


    const blogs = [
        {
            id: 1,
            image: "/assets/blog1.webp",
            title:
                "How to Choose the Right Property for Your Investment Goals",
            excerpt:
                "Understand the key factors to consider before investing in a property and how to identify the right opportunity.",
            category: "Investment Tips",
            date: "2026-08-08",
            author: "JFS Realty",
        },

        {
            id: 2,
            image: "/assets/blog2.webp",
            title:
                "Smart Real Estate Investment Strategies for Today's Market",
            excerpt:
                "Explore practical strategies that can help investors make confident and informed real estate decisions.",
            category: "Market Trends",
            date: "2026-08-05",
            author: "JFS Realty",
        },

        {
            id: 3,
            image: "/assets/blog3.webp",
            title:
                "Things to Know Before Buying Land in Pune",
            excerpt:
                "From location and connectivity to documentation and future growth, here are the essentials to check before buying land.",
            category: "Buying Guide",
            date: "2026-08-02",
            author: "JFS Realty",
        },

        {
            id: 4,
            image: "/assets/blog4.webp",
            title:
                "Why Location Still Matters in Real Estate",
            excerpt:
                "Discover how infrastructure, connectivity and surrounding development influence long-term property value.",
            category: "Market Trends",
            date: "2026-07-29",
            author: "JFS Realty",
        },

        {
            id: 5,
            image: "/assets/blog5.webp",
            title:
                "5 Important Things Every First-Time Property Buyer Should Know",
            excerpt:
                "Buying your first property can feel overwhelming. Here are the important things you should understand before making a decision.",
            category: "Buying Guide",
            date: "2026-07-25",
            author: "JFS Realty",
        },

        {
            id: 6,
            image: "/assets/blog6.webp",
            title:
                "How Infrastructure Development Impacts Property Prices",
            excerpt:
                "New roads, metro connectivity and commercial development can significantly influence property demand and future values.",
            category: "Market Trends",
            date: "2026-07-21",
            author: "JFS Realty",
        },

        {
            id: 7,
            image: "/assets/blog7.webp",
            title:
                "Residential vs Commercial Property Investment",
            excerpt:
                "Compare residential and commercial real estate investments to understand which option may suit your goals.",
            category: "Investment Tips",
            date: "2026-07-17",
            author: "JFS Realty",
        },

        {
            id: 8,
            image: "/assets/blog8.webp",
            title:
                "Understanding Property Documents Before Buying",
            excerpt:
                "Learn about the important documents you should verify before purchasing a property.",
            category: "Buying Guide",
            date: "2026-07-12",
            author: "JFS Realty",
        },

        {
            id: 9,
            image: "/assets/blog9.webp",
            title:
                "JFS Realty Expands Its Property Advisory Services",
            excerpt:
                "JFS Realty continues to strengthen its services with a focus on property advisory and customer-first solutions.",
            category: "Company News",
            date: "2026-07-08",
            author: "JFS Realty",
        },

        {
            id: 10,
            image: "/assets/blog10.webp",
            title:
                "The Growing Demand for Premium Commercial Spaces",
            excerpt:
                "Explore why businesses and investors are increasingly looking toward premium commercial developments.",
            category: "Market Trends",
            date: "2026-07-04",
            author: "JFS Realty",
        },

        {
            id: 11,
            image: "/assets/blog11.webp",
            title:
                "A Simple Guide to Evaluating Property Locations",
            excerpt:
                "Location is one of the most important factors in real estate. Learn how to evaluate it effectively.",
            category: "Buying Guide",
            date: "2026-06-29",
            author: "JFS Realty",
        },

        {
            id: 12,
            image: "/assets/blog12.webp",
            title:
                "Real Estate Investment Planning for Long-Term Growth",
            excerpt:
                "Build a smarter property investment strategy by focusing on location, demand, value and long-term growth.",
            category: "Investment Tips",
            date: "2026-06-24",
            author: "JFS Realty",
        },
    ];


    const categories = [
        "All",
        "Market Trends",
        "Buying Guide",
        "Investment Tips",
        "Company News",
    ];


    const filteredBlogs = useMemo(() => {
        let result = [...blogs];

        // CATEGORY
        if (category !== "All") {
            result = result.filter(
                (blog) => blog.category === category
            );
        }

        // SEARCH
        if (search.trim()) {
            const query = search.toLowerCase();

            result = result.filter((blog) =>
                `${blog.title} ${blog.excerpt} ${blog.category} ${blog.author}`
                    .toLowerCase()
                    .includes(query)
            );
        }

        // SORT
        if (sortBy === "latest") {
            result.sort(
                (a, b) =>
                    new Date(b.date) -
                    new Date(a.date)
            );
        }

        if (sortBy === "oldest") {
            result.sort(
                (a, b) =>
                    new Date(a.date) -
                    new Date(b.date)
            );
        }

        if (sortBy === "title") {
            result.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        return result;
    }, [blogs, category, search, sortBy]);



    const totalPages = Math.ceil(
        filteredBlogs.length / blogsPerPage
    );

    const startIndex =
        (page - 1) * blogsPerPage;

    const displayedBlogs = filteredBlogs.slice(
        startIndex,
        startIndex + blogsPerPage
    );


    // Reset page when filtering
    const handleCategoryChange = (value) => {
        setCategory(value);
        setPage(1);
    };

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };


    const formatDate = (date) => {
        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );
    };


    return (
        <Box
    sx={{
        minHeight: "100vh",

        
        background: `
            radial-gradient(
                circle at 8% 10%,
                rgba(59,130,246,.10),
                transparent 28%
            ),
            radial-gradient(
                circle at 92% 70%,
                rgba(239,68,68,.08),
                transparent 30%
            ),
            linear-gradient(
                180deg,
                #F7FAFF 0%,
                #F8FBFF 55%,
                #FFF8FA 100%
            )
        `,

        pt: {
            xs: 3,
            sm: 4,
            md: 5,
        },

        pb: {
            xs: 6,
            md: 10,
        },

        width: "100%",
        overflow: "hidden",
    }}
>
    {/* DECORATION */}
    <Box
        sx={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(239,68,68,.07)",
            filter: "blur(110px)",
            pointerEvents: "none",
        }}
    />

    <Box
        sx={{
            position: "absolute",
            bottom: -180,
            left: -140,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(37,99,235,.07)",
            filter: "blur(110px)",
            pointerEvents: "none",
        }}
    />

    {/* FULL WIDTH CONTENT */}
    <Container
        maxWidth={false}
        disableGutters
        sx={{
            position: "relative",
            zIndex: 2,

            width: "100%",
            maxWidth: "none",

            px: {
                xs: 2,
                sm: 3,
                md: 5,
                lg: 7,
                xl: 9,
            },
        }}
    >
        {/* HEADER */}
        <Box
            sx={{
                width: "100%",
                textAlign: "center",

                mb: {
                    xs: 4,
                    md: 6,
                },
            }}
        >
            <Typography
                sx={{
                    color: "rgb(231,0,69)",
                    fontSize: {
                        xs: 10,
                        sm: 11,
                    },
                    fontWeight: 900,
                    letterSpacing: 2.5,
                    textTransform: "uppercase",
                    mb: 1.5,
                }}
            >
                JFS Realty Insights
            </Typography>

            <Typography
                component="h1"
                sx={{
                    color: "#172554",
                    fontWeight: 900,

                    fontSize: {
                        xs: 25,
                        sm: 30,
                        md: 38,
                    },

                    lineHeight: 1.1,
                    letterSpacing: "-1.2px",
                    mb: 2,
                }}
            >
                Real Estate{" "}
                <Box
                    component="span"
                    sx={{
                        color: "rgb(231,0,69)",
                    }}
                >
                    Insights
                </Box>
            </Typography>

            <Typography
                sx={{
                    color: "#64748B",

                    fontSize: {
                        xs: 13,
                        sm: 14,
                        md: 16,
                    },

                    lineHeight: 1.8,

                    width: "100%",
                    maxWidth: "auto",

                    mx: "auto",
                }}
            >
                Explore property insights, market trends,
                buying guides and investment ideas from
                JFS Realty.
            </Typography>
        </Box>

        {/* SEARCH + SORT */}
        <Box
            sx={{
                display: "flex",

                flexDirection: {
                    xs: "column",
                    md: "row",
                },

                gap: 1.5,
                mb: 3,

                width: "100%",
            }}
        >
            <TextField
                fullWidth
                value={search}
                onChange={(e) =>
                    handleSearch(e.target.value)
                }
                placeholder="Search articles..."
                sx={{
                    bgcolor: "rgba(255,255,255,.9)",

                    "& .MuiOutlinedInput-root": {
                        height: 48,
                        borderRadius: 2,

                        "& fieldset": {
                            borderColor:
                                "rgba(23,37,84,.12)",
                        },

                        "&:hover fieldset": {
                            borderColor:
                                "rgba(23,37,84,.25)",
                        },

                        "&.Mui-focused fieldset": {
                            borderColor:
                                "rgb(231,0,69)",
                        },
                    },
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon
                                sx={{
                                    color: "#94A3B8",
                                }}
                            />
                        </InputAdornment>
                    ),
                }}
            />

            <FormControl
                sx={{
                    minWidth: {
                        xs: "100%",
                        md: 190,
                    },
                }}
            >
                <Select
                    value={sortBy}
                    onChange={(e) => {
                        setSortBy(e.target.value);
                        setPage(1);
                    }}
                    sx={{
                        height: 48,
                        borderRadius: 2,
                        bgcolor: "rgba(255,255,255,.9)",

                        "& fieldset": {
                            borderColor:
                                "rgba(23,37,84,.12)",
                        },
                    }}
                >
                    <MenuItem value="latest">
                        Latest First
                    </MenuItem>

                    <MenuItem value="oldest">
                        Oldest First
                    </MenuItem>

                    <MenuItem value="title">
                        Title A–Z
                    </MenuItem>
                </Select>
            </FormControl>
        </Box>

        {/* CATEGORY FILTER */}
        <Box
            sx={{
                display: "flex",
                gap: 1,
                flexWrap: "wrap",

                mb: {
                    xs: 3,
                    md: 4,
                },
            }}
        >
            {categories.map((item) => (
                <Chip
                    key={item}
                    label={item}
                    onClick={() =>
                        handleCategoryChange(item)
                    }
                    sx={{
                        height: 36,
                        px: 0.8,
                        borderRadius: 2,
                        fontWeight: 700,
                        fontSize: 12,

                        color:
                            category === item
                                ? "#FFFFFF"
                                : "#475569",

                        bgcolor:
                            category === item
                                ? "rgb(231,0,69)"
                                : "#FFFFFF",

                        border:
                            category === item
                                ? "1px solid rgb(231,0,69)"
                                : "1px solid rgba(23,37,84,.10)",

                        boxShadow:
                            category === item
                                ? "0 7px 18px rgba(231,0,69,.15)"
                                : "none",

                        "&:hover": {
                            bgcolor:
                                category === item
                                    ? "rgb(205,0,61)"
                                    : "#F8FAFC",
                        },
                    }}
                />
            ))}
        </Box>

        {/* BLOG GRID */}
        {displayedBlogs.length > 0 ? (
            <Box
                sx={{
                    display: "grid",

                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                        md: "repeat(3, minmax(0, 1fr))",
                    },

                    gap: {
                        xs: 2.5,
                        sm: 3,
                        md: 3.5,
                    },

                    width: "100%",
                }}
            >
                {displayedBlogs.map((blog) => (
                    <Box
                        key={blog.id}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                            minWidth: 0,

                            bgcolor: "#FFFFFF",

                            border:
                                "1px solid rgba(23,37,84,.08)",

                            borderRadius: 3,
                            overflow: "hidden",

                            boxShadow:
                                "0 10px 35px rgba(23,37,84,.06)",

                            transition:
                                "transform .3s ease, box-shadow .3s ease",

                            "&:hover": {
                                transform:
                                    "translateY(-6px)",

                                boxShadow:
                                    "0 20px 45px rgba(23,37,84,.12)",
                            },
                        }}
                    >
                        {/* IMAGE */}
                        <Box
                            sx={{
                                position: "relative",

                                height: {
                                    xs: 220,
                                    sm: 210,
                                    md: 220,
                                },

                                overflow: "hidden",
                            }}
                        >
                            <Box
                                component="img"
                                src={blog.image}
                                alt={blog.title}
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    display: "block",

                                    objectFit: "cover",

                                    transition:
                                        "transform .6s ease",

                                    "&:hover": {
                                        transform:
                                            "scale(1.06)",
                                    },
                                }}
                            />

                            <Chip
                                label={blog.category}
                                size="small"
                                sx={{
                                    position: "absolute",
                                    top: 14,
                                    left: 14,

                                    bgcolor:
                                        "rgba(255,255,255,.95)",

                                    color:
                                        "rgb(231,0,69)",

                                    fontWeight: 800,
                                    fontSize: 10,
                                    borderRadius: 1.5,
                                }}
                            />
                        </Box>

                        {/* CONTENT */}
                        <Box
                            sx={{
                                p: {
                                    xs: 2,
                                    sm: 2.5,
                                    md: 2.7,
                                },

                                display: "flex",
                                flexDirection: "column",
                                flex: 1,
                            }}
                        >
                            {/* DATE + AUTHOR */}
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    flexWrap: "wrap",
                                    mb: 1.5,
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.6,
                                    }}
                                >
                                    <CalendarTodayOutlinedIcon
                                        sx={{
                                            fontSize: 13,
                                            color: "#94A3B8",
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            color: "#94A3B8",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {formatDate(blog.date)}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.6,
                                    }}
                                >
                                    <PersonOutlineOutlinedIcon
                                        sx={{
                                            fontSize: 15,
                                            color: "#94A3B8",
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            color: "#94A3B8",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {blog.author}
                                    </Typography>
                                </Box>
                            </Box>

                            {/* TITLE */}
                            <Typography
                                component="h2"
                                sx={{
                                    color: "#172554",

                                    fontSize: {
                                        xs: 17,
                                        md: 18,
                                    },

                                    fontWeight: 800,
                                    lineHeight: 1.35,
                                    mb: 1.3,

                                    display:
                                        "-webkit-box",

                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient:
                                        "vertical",

                                    overflow: "hidden",
                                }}
                            >
                                {blog.title}
                            </Typography>

                            {/* EXCERPT */}
                            <Typography
                                sx={{
                                    color: "#64748B",
                                    fontSize: 13,
                                    lineHeight: 1.7,
                                    mb: 2.5,

                                    display:
                                        "-webkit-box",

                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient:
                                        "vertical",

                                    overflow: "hidden",
                                }}
                            >
                                {blog.excerpt}
                            </Typography>

                            {/* READ MORE */}
                            <Button
                                onClick={() =>
                                    navigate(
                                        `/blogs/${blog.id}`
                                    )
                                }
                                endIcon={
                                    <ArrowForwardIcon />
                                }
                                sx={{
                                    mt: "auto",
                                    alignSelf: "flex-start",

                                    p: 0,
                                    minWidth: "auto",

                                    color:
                                        "rgb(231,0,69)",

                                    fontSize: 13,
                                    fontWeight: 800,
                                    textTransform: "none",

                                    "&:hover": {
                                        bgcolor:
                                            "transparent",

                                        color:
                                            "rgb(205,0,61)",

                                        "& .MuiButton-endIcon":
                                            {
                                                transform:
                                                    "translateX(4px)",
                                            },
                                    },

                                    "& .MuiButton-endIcon":
                                        {
                                            transition:
                                                "transform .25s ease",
                                        },
                                }}
                            >
                                Read More
                            </Button>
                        </Box>
                    </Box>
                ))}
            </Box>
        ) : (
            <Box
                sx={{
                    py: 10,
                    textAlign: "center",

                    bgcolor:
                        "rgba(255,255,255,.7)",

                    borderRadius: 3,

                    border:
                        "1px solid rgba(23,37,84,.08)",
                }}
            >
                <Typography
                    sx={{
                        color: "#172554",
                        fontWeight: 800,
                        fontSize: 20,
                        mb: 1,
                    }}
                >
                    No articles found
                </Typography>

                <Typography
                    sx={{
                        color: "#64748B",
                        fontSize: 14,
                    }}
                >
                    Try another search or category.
                </Typography>
            </Box>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",

                    mt: {
                        xs: 4,
                        md: 6,
                    },
                }}
            >
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(_, value) =>
                        setPage(value)
                    }
                    shape="rounded"
                    sx={{
                        "& .MuiPaginationItem-root": {
                            fontWeight: 700,
                            color: "#475569",
                        },

                        "& .Mui-selected": {
                            bgcolor:
                                "rgb(231,0,69) !important",
                            color: "#FFFFFF",
                        },
                    }}
                />
            </Box>
        )}
    </Container>
</Box>
    );
};


export default Blog;