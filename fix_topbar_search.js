const fs = require('fs');
const path = 'c:/Users/abiaj/Desktop/learning path dashboard/frontend/src/components/Layout/Topbar.jsx';
let content = fs.readFileSync(path, 'utf8');

// Add import for localCourses
if (!content.includes("import { courses as localCourses }")) {
    content = content.replace(
        "import { useTheme } from '../../context/ThemeContext';",
        "import { useTheme } from '../../context/ThemeContext';\nimport { courses as localCourses } from '../../data/courses';"
    );
}

// Add state for search results
if (!content.includes("const [filteredCourses, setFilteredCourses] =")) {
    const stateMatch = /const \[searchQuery, setSearchQuery\] = React\.useState\('');/;
    const stateAddition = `const [searchQuery, setSearchQuery] = React.useState('');
  const [filteredCourses, setFilteredCourses] = React.useState([]);`;
    content = content.replace(stateMatch, stateAddition);
}

// Add effect for filtering
if (!content.includes("React.useEffect(() => {\n    if (searchQuery.trim() === '')")) {
    const effectInsertionPoint = /searchInputRef\.current\.focus\(\);\s*\}\s*\}, \[isSearchExpanded\]\);/;
    const filterEffect = `\n\n  React.useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredCourses([]);
      return;
    }
    const results = localCourses.filter(course => 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5); // Limit to top 5 results
    setFilteredCourses(results);
  }, [searchQuery]);`;
    content = content.replace(effectInsertionPoint, m => m + filterEffect);
}

// Add Dropdown to JSX
const dropdownInsertionPoint = /<\/div>\s*\{showNotifications && \(/;
const dropdownJSX = `
          {/* Search Results Dropdown */}
          {isSearchExpanded && filteredCourses.length > 0 && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2 space-y-1">
                {filteredCourses.map(course => (
                  <button
                    key={course.id}
                    onClick={() => {
                        navigate(\`/course/\${course.id}\`);
                        setIsSearchExpanded(false);
                        setSearchQuery('');
                    }}
                    className="flex items-center w-full p-2 gap-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors text-left group"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                      <img src={course.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-black text-slate-900 dark:text-white truncate">{course.title}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{course.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
`;

// This replacement is tricky because of the structure. Let's look for the end of the search div.
const searchDivEndMatch = /<\/div>\s*{\/\* Notification Bell \*\/}/;
content = content.replace(searchDivEndMatch, dropdownJSX + '        {/* Notification Bell */}');

fs.writeFileSync(path, content, 'utf8');
console.log('Successfully updated Topbar.jsx with Live Search Suggestions');
