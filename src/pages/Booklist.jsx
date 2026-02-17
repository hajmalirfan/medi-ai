import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import BookDetailView from '../components/BookDetailView';
import RecommendationSection from '../components/RecommendationSection';

/**
 * Booklist Page Component
 * Medical textbook library with search, filters, and chatbot integration
 */
const Booklist = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        year: 'All Years',
        type: 'All Types',
        subject: 'All Subjects'
    });
    const [selectedBook, setSelectedBook] = useState(null);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Mock medical textbooks data
    const mockBooks = [
        {
            id: 1,
            title: "Gray's Anatomy for Students",
            author: "Richard Drake",
            edition: "4th Edition",
            year: "1st Year",
            subject: "Anatomy",
            type: "Core",
            description: "The ultimate anatomy textbook for medical students, featuring comprehensive coverage of human anatomy with clinical correlations and stunning illustrations.",
            chapters: ["Introduction to Anatomy", "Back", "Upper Limb", "Thorax", "Abdomen", "Pelvis", "Lower Limb", "Head and Neck", "Brain"]
        },
        {
            id: 2,
            title: "Ganong's Review of Medical Physiology",
            author: "Kim Barrett",
            edition: "26th Edition",
            year: "1st Year",
            subject: "Physiology",
            type: "Core",
            description: "A comprehensive review of medical physiology covering all major organ systems with detailed explanations and diagrams.",
            chapters: ["Cellular Physiology", "Neurophysiology", "Cardiovascular Physiology", "Respiratory Physiology", "Renal Physiology", "Gastrointestinal Physiology", "Endocrine Physiology"]
        },
        {
            id: 3,
            title: "Harper's Illustrated Biochemistry",
            author: "Robert Murray",
            edition: "31st Edition",
            year: "1st Year",
            subject: "Biochemistry",
            type: "Core",
            description: "The leading biochemistry textbook with clear explanations and detailed illustrations of biochemical pathways.",
            chapters: ["Biochemistry of the Cell", "Protein Structure", "Enzymes", "Carbohydrate Metabolism", "Lipid Metabolism", "Protein Metabolism", "Clinical Biochemistry"]
        },
        {
            id: 4,
            title: "Robbins Pathologic Basis of Disease",
            author: "Vinay Kumar",
            edition: "10th Edition",
            year: "2nd Year",
            subject: "Pathology",
            type: "Core",
            description: "The definitive pathology textbook connecting disease mechanisms to clinical manifestations.",
            chapters: ["Cell Injury", "Inflammation", "Repair", "Hemodynamic Disorders", "Genetic Disorders", "Neoplasia", "Infectious Diseases"]
        },
        {
            id: 5,
            title: "Goodman & Gilman's Pharmacology",
            author: "Laurence Brunton",
            edition: "14th Edition",
            year: "2nd Year",
            subject: "Pharmacology",
            type: "Core",
            description: "The gold standard pharmacology text covering drug mechanisms and therapeutic applications.",
            chapters: ["Principles of Pharmacology", "Autonomic Pharmacology", "Cardiovascular Pharmacology", "Neuropharmacology", "Endocrine Pharmacology", "Chemotherapy"]
        },
        {
            id: 6,
            title: "Jawetz, Melnick & Adelberg's Medical Microbiology",
            author: "Geo. Brooks",
            edition: "28th Edition",
            year: "2nd Year",
            subject: "Microbiology",
            type: "Core",
            description: "Comprehensive medical microbiology covering bacteria, viruses, fungi, and parasites.",
            chapters: ["General Microbiology", "Bacteriology", "Virology", "Mycology", "Parasitology", "Immunity", "Clinical Microbiology"]
        },
        {
            id: 7,
            title: "Harrison's Principles of Internal Medicine",
            author: "Dennis Kasper",
            edition: "21st Edition",
            year: "3rd Year",
            subject: "Medicine",
            type: "Reference",
            description: "The definitive reference for internal medicine covering all aspects of adult disease.",
            chapters: ["Cardiology", "Pulmonology", "Gastroenterology", "Nephrology", "Endocrinology", "Hematology", "Oncology"]
        },
        {
            id: 8,
            title: "Schwartz's Principles of Surgery",
            author: "F. Charles Brunicardi",
            edition: "11th Edition",
            year: "3rd Year",
            subject: "Surgery",
            type: "Core",
            description: "Comprehensive surgery textbook covering surgical principles and techniques.",
            chapters: ["Surgical Principles", "Surgical Metabolism", "Wound Healing", "Trauma", "Breast", "Endocrine", "Vascular Surgery"]
        },
        {
            id: 9,
            title: "Williams Obstetrics",
            author: "F. Gary Cunningham",
            edition: "26th Edition",
            year: "4th Year",
            subject: "Obstetrics & Gynecology",
            type: "Core",
            description: "The leading obstetrics textbook covering pregnancy, labor, and delivery.",
            chapters: ["Pregnancy Physiology", "Prenatal Care", "Labor and Delivery", "Obstetric Complications", "Gynecology", "Reproductive Endocrinology"]
        },
        {
            id: 10,
            title: "Nelson Textbook of Pediatrics",
            author: "Robert Kliegman",
            edition: "22nd Edition",
            year: "4th Year",
            subject: "Pediatrics",
            type: "Core",
            description: "Comprehensive pediatric medicine textbook covering childhood diseases and disorders.",
            chapters: ["Growth and Development", "Neonatology", "Infectious Diseases", "Cardiology", "Respiratory", "Gastrointestinal", "Nephrology"]
        },
        {
            id: 11,
            title: "Kaplan & Sadock's Synopsis of Psychiatry",
            author: "Benjamin Sadock",
            edition: "12th Edition",
            year: "4th Year",
            subject: "Psychiatry",
            type: "Reference",
            description: "Comprehensive psychiatry textbook covering mental disorders and their treatment.",
            chapters: ["Psychiatric Evaluation", "Anxiety Disorders", "Mood Disorders", "Psychotic Disorders", "Personality Disorders", "Child Psychiatry", "Treatment Modalities"]
        },
        {
            id: 12,
            title: "Fitzpatrick's Dermatology",
            author: "Klaus Wolff",
            edition: "9th Edition",
            year: "5th Year",
            subject: "Dermatology",
            type: "Reference",
            description: "Comprehensive dermatology reference covering skin diseases and treatments.",
            chapters: ["Basic Science", "Dermatitis", "Psoriasis", "Skin Infections", "Skin Tumors", "Nail Disorders", "Cosmetic Dermatology"]
        }
    ];

    // Load books on mount
    useEffect(() => {
        setTimeout(() => {
            setBooks(mockBooks);
            setLoading(false);
        }, 500);
    }, []);

    // Filter books based on search and filters
    const filteredBooks = books.filter(book => {
        const matchesSearch = searchTerm === '' ||
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesYear = filters.year === 'All Years' || book.year === filters.year;
        const matchesType = filters.type === 'All Types' || book.type === filters.type;
        const matchesSubject = filters.subject === 'All Subjects' || book.subject === filters.subject;

        return matchesSearch && matchesYear && matchesType && matchesSubject;
    });

    /**
     * Handle opening book details
     */
    const handleOpenBook = (book) => {
        setSelectedBook(book);
    };

    /**
     * Handle going back to book list from details
     */
    const handleBackToList = () => {
        setSelectedBook(null);
    };

    /**
     * Handle asking questions from a book
     * Navigates to chat with book context
     */
    const handleAskFromBook = (book, chapter = null) => {
        const context = chapter
            ? `Using ${book.title} - Chapter: ${chapter}. Please answer based on this specific book and chapter.`
            : `Using ${book.title}. Please answer based on this book.`;

        // Store context in sessionStorage for the chat page
        sessionStorage.setItem('bookContext', context);
        sessionStorage.setItem('selectedBook', JSON.stringify(book));

        // Navigate to chat
        navigate('/chat');
    };

    /**
     * Handle clicking on a recommended book
     */
    const handleRecommendationClick = (book) => {
        const foundBook = books.find(b => b.title === book.title);
        if (foundBook) {
            handleOpenBook(foundBook);
        } else {
            // If book not in current list, create a basic one
            handleOpenBook({
                id: Date.now(),
                title: book.title,
                author: book.author,
                edition: "Various",
                year: "Various",
                subject: "General",
                type: "Reference",
                description: "A popular medical textbook."
            });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
                {/* Page Header with Back Button */}
                <div className="flex items-center mb-6">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-600 rounded-xl hover:bg-gray-100 transition-colors shadow-sm mr-4"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span>Back</span>
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Booklist</h1>
                        <p className="text-gray-500 mt-1">Medical textbook library for your studies</p>
                    </div>
                </div>

                {selectedBook ? (
                    /* Book Detail View */
                    <BookDetailView
                        book={selectedBook}
                        onBack={handleBackToList}
                        onAskFromBook={handleAskFromBook}
                    />
                ) : (
                    /* Book List View */
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Left Sidebar - Filters & Recommendations */}
                        <div className="lg:col-span-1 space-y-6">
                            <FilterPanel
                                filters={filters}
                                onFilterChange={setFilters}
                            />
                            <RecommendationSection
                                onBookClick={handleRecommendationClick}
                            />
                        </div>

                        {/* Main Content - Book Grid */}
                        <div className="lg:col-span-3">
                            {/* Search Bar */}
                            <div className="mb-6">
                                <SearchBar
                                    searchTerm={searchTerm}
                                    onSearch={setSearchTerm}
                                />
                            </div>

                            {/* Results Count */}
                            <div className="mb-4 flex items-center justify-between">
                                <p className="text-gray-500">
                                    {loading ? 'Loading...' : `Showing ${filteredBooks.length} books`}
                                </p>
                            </div>

                            {/* Book Grid */}
                            {loading ? (
                                <div className="flex items-center justify-center h-64">
                                    <div className="text-center">
                                        <div className="w-12 h-12 border-4 border-gray-200 border-t-gray-600 rounded-full animate-spin mx-auto mb-4"></div>
                                        <p className="text-gray-500">Loading books...</p>
                                    </div>
                                </div>
                            ) : filteredBooks.length === 0 ? (
                                <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                    <p className="text-gray-500">No books found matching your criteria</p>
                                    <button
                                        onClick={() => { setSearchTerm(''); setFilters({ year: 'All Years', type: 'All Types', subject: 'All Subjects' }); }}
                                        className="mt-4 text-gray-600 hover:text-gray-800 underline"
                                    >
                                        Clear filters
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                    {filteredBooks.map((book) => (
                                        <BookCard
                                            key={book.id}
                                            book={book}
                                            onOpen={handleOpenBook}
                                            onAskFromBook={handleAskFromBook}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="py-4 text-center text-gray-400 text-sm bg-white border-t border-gray-100">
                <p>© 2026 Medi AI - Your Health Assistant</p>
            </footer>
        </div>
    );
};

export default Booklist;
