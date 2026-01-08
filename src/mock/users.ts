import { seededRandom, pickOne, weightedPick, randomInt, randomFloat, seedFromString } from './seed';
import type {
  User,
  UserStatus,
  UserPlan,
  UserFilters,
  PaginatedResult,
  UserSortField,
  SortDirection,
} from './types';

// Import name lists from metrics.ts (we'll define them here for clarity)
const FIRST_NAMES = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Carol', 'Kevin', 'Amanda', 'Brian', 'Dorothy', 'George', 'Melissa',
  'Timothy', 'Deborah', 'Ronald', 'Stephanie', 'Edward', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
  'Nicholas', 'Angela', 'Eric', 'Shirley', 'Jonathan', 'Anna', 'Stephen', 'Brenda',
  'Larry', 'Pamela', 'Justin', 'Emma', 'Scott', 'Nicole', 'Brandon', 'Helen',
  'Benjamin', 'Samantha', 'Samuel', 'Katherine', 'Gregory', 'Christine', 'Alexander', 'Debra',
  'Patrick', 'Rachel', 'Frank', 'Carolyn', 'Raymond', 'Janet', 'Jack', 'Virginia',
  'Dennis', 'Maria', 'Jerry', 'Heather', 'Tyler', 'Diane', 'Aaron', 'Julie',
  'Henry', 'Joyce', 'Adam', 'Kelly', 'Douglas', 'Christina', 'Nathan', 'Joan',
  'Zachary', 'Evelyn', 'Kyle', 'Judith', 'Noah', 'Megan', 'Ethan', 'Cheryl',
  'Jeremy', 'Andrea', 'Walter', 'Hannah', 'Christian', 'Jacqueline', 'Keith', 'Martha',
  'Roger', 'Gloria', 'Terry', 'Teresa', 'Gerald', 'Sara', 'Harold', 'Janice',
  'Sean', 'Marie', 'Austin', 'Julia', 'Carl', 'Grace', 'Arthur', 'Judy',
  'Lawrence', 'Theresa', 'Dylan', 'Madison', 'Jesse', 'Beverly', 'Jordan', 'Denise',
  'Bryan', 'Marilyn', 'Billy', 'Amber', 'Joe', 'Danielle', 'Bruce', 'Rose',
  'Gabriel', 'Brittany', 'Logan', 'Diana', 'Alan', 'Abigail', 'Juan', 'Jane',
  'Wayne', 'Lori', 'Roy', 'Alexis', 'Ralph', 'Tiffany', 'Randy', 'Kayla',
  'Eugene', 'Natalie', 'Vincent', 'Olivia', 'Russell', 'Kristin', 'Louis', 'Crystal',
  'Philip', 'Michelle', 'Bobby', 'Stephanie', 'Johnny', 'Tina', 'Willie', 'Kathy',
  'Albert', 'Rachel', 'Harry', 'Sandra', 'Lawrence', 'Emma',
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris', 'Sanchez',
  'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King',
  'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams',
  'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts',
  'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker', 'Cruz', 'Edwards',
  'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy', 'Cook', 'Rogers',
  'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson', 'Bailey', 'Reed', 'Kelly',
  'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson', 'Watson', 'Brooks',
  'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza', 'Ruiz', 'Hughes',
  'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers', 'Long', 'Ross',
  'Foster', 'Jimenez', 'Powell', 'Jenkins', 'Perry', 'Russell', 'Sullivan', 'Bell',
  'Coleman', 'Butler', 'Henderson', 'Barnes', 'Gonzales', 'Fisher', 'Vasquez', 'Simmons',
  'Romero', 'Jordan', 'Patterson', 'Alexander', 'Hamilton', 'Graham', 'Reynolds', 'Griffin',
  'Wallace', 'Moreno', 'West', 'Cole', 'Hayes', 'Bryant', 'Herrera', 'Gibson',
  'Ellis', 'Tran', 'Medina', 'Aguilar', 'Stevens', 'Murray', 'Ford', 'Castro',
  'Marshall', 'Owens', 'Harrison', 'Fernandez', 'Mcdonald', 'Woods', 'Washington', 'Kennedy',
  'Wells', 'Vargas', 'Henry', 'Chen', 'Freeman', 'Webb', 'Tucker', 'Guzman',
  'Burns', 'Crawford', 'Olson', 'Simpson', 'Porter', 'Hunter', 'Gordon', 'Mendez',
  'Silva', 'Shaw', 'Snyder', 'Mason', 'Dixon', 'Munoz', 'Hunt', 'Hicks',
  'Holmes', 'Palmer', 'Wagner', 'Black', 'Robertson', 'Boyd', 'Rose', 'Stone',
  'Salazar', 'Fox', 'Warren', 'Mills', 'Meyer', 'Rice', 'Schmidt', 'Garza',
  'Daniels', 'Ferguson', 'Nichols', 'Stephens', 'Soto', 'Weaver', 'Ryan', 'Gardner',
  'Payne', 'Grant', 'Dunn', 'Kelley', 'Spencer', 'Hawkins', 'Arnold', 'Pierce',
  'Vazquez', 'Hansen', 'Peters', 'Santos', 'Hart', 'Bradley', 'Knight', 'Elliott',
  'Cunningham', 'Duncan', 'Armstrong', 'Hudson', 'Carroll', 'Lane', 'Riley', 'Andrews',
  'Alvarado', 'Ray', 'Delgado', 'Berry', 'Perkins', 'Hoffman', 'Johnston', 'Matthews',
  'Pena', 'Richards', 'Contreras', 'Willis', 'Carpenter', 'Lawrence', 'Sandoval', 'Guerrero',
  'George', 'Chapman', 'Rios', 'Estrada', 'Ortega', 'Watkins', 'Greene', 'Nunez',
  'Wheeler', 'Valdez', 'Harper', 'Lynch', 'Barker', 'Maldonado', 'Zimmerman', 'Vaughn',
  'Frank', 'Mccoy', 'Garrett', 'Bauer', 'Fields', 'Carr', 'Lucas', 'Norman',
  'Obrien', 'Mccarthy', 'Bishop', 'Thornton', 'Mclaughlin', 'Newton', 'Potter', 'Francis',
  'Erickson', 'Mann', 'Horton', 'Shelton', 'Bowman', 'Fuller', 'Welch', 'Parsons',
  'Holland', 'Schneider', 'Mullins', 'Bass', 'Reeves', 'Hoffman', 'Phelps', 'Gross',
  'Patrick', 'Briggs', 'Sharp', 'Bowen', 'Daniel', 'Barber', 'Cummings', 'Hines',
  'Baldwin', 'Griffith', 'Valdez', 'Hubbard', 'Salinas', 'Reeves', 'Warner', 'Stevenson',
  'Burgess', 'Santos', 'Tate', 'Cross', 'Garner', 'Mann', 'Mack', 'Moss',
  'Thornton', 'Dennis', 'Mcgee', 'Farmer', 'Delgado', 'Aguilar', 'Vega', 'Glover',
  'Manning', 'Cohen', 'Harmon', 'Rodgers', 'Robbins', 'Newton', 'Todd', 'Cruz',
  'Blair', 'Higgins', 'Ingram', 'Reese', 'Cannon', 'Strickland', 'Townsend', 'Potter',
  'Goodwin', 'Walton', 'Rowe', 'Hampton', 'Ortega', 'Patton', 'Swanson', 'Joseph',
  'Francis', 'Goodman', 'Maldonado', 'Yates', 'Becker', 'Erickson', 'Hodges', 'Rios',
  'Conner', 'Adkins', 'Webster', 'Norman', 'Malone', 'Hammond', 'Flowers', 'Cobb',
  'Moody', 'Quinn', 'Blake', 'Maxwell', 'Pope', 'Floyd', 'Osborne', 'Paul',
  'Mccarthy', 'Guerrero', 'Lindsey', 'Estrada', 'Sandoval', 'Gibbs', 'Tyler', 'Gross',
  'Fitzgerald', 'Stokes', 'Doyle', 'Sherman', 'Saunders', 'Wise', 'Colon', 'Gill',
  'Alvarado', 'Greer', 'Padilla', 'Simon', 'Waters', 'Nunez', 'Ballard', 'Schwartz',
  'Banks', 'Howell', 'Santos', 'Briggs', 'Franklin', 'Hughes', 'Sharp', 'Dawson',
  'Sanchez', 'Wright', 'Morales', 'Ferguson', 'Ortiz', 'Douglas', 'Harrison', 'Gibson',
  'Wallace', 'Sullivan', 'Woods', 'Cole', 'West', 'Jordan', 'Owens', 'Reynolds',
  'Fisher', 'Ellis', 'Harrison', 'Williamson', 'Montgomery', 'Williamson', 'Johnston', 'Banks',
  'Meyer', 'Bishop', 'Mccoy', 'Howell', 'Alvarez', 'Morrison', 'Hansen', 'Fernandez',
  'Garza', 'Harvey', 'Little', 'Burton', 'Stanley', 'Nguyen', 'George', 'Jacobs',
  'Reid', 'Kim', 'Fuller', 'Lynch', 'Dean', 'Gilbert', 'Garrett', 'Romero',
  'Welch', 'Larson', 'Frazier', 'Burke', 'Hanson', 'Day', 'Mendoza', 'Moreno',
  'Bowman', 'Medina', 'Fowler', 'Brewer', 'Hoffman', 'Carlson', 'Silva', 'Pearson',
  'Holland', 'Douglas', 'Fleming', 'Jensen', 'Vargas', 'Byrd', 'Davidson', 'Hopkins',
  'May', 'Terry', 'Herrera', 'Wade', 'Soto', 'Walters', 'Curtis', 'Neal',
  'Caldwell', 'Mcbride', 'Logan', 'Levy', 'Manning', 'Hodge', 'Shelton', 'Luna',
  'Mcclain', 'Mcbride', 'Hendricks', 'Rocha', 'Lucero', 'Warner', 'Coffey', 'Mclean',
  'Garner', 'Coffey', 'Reid', 'Dickson', 'Chase', 'Bouchard', 'Mclaughlin', 'Marks',
  'Cote', 'Colon', 'Foley', 'Vaughn', 'Cochran', 'Villa', 'Mccall', 'Sanford',
  'Russo', 'Cleary', 'Brock', 'Church', 'Chung', 'Gentry', 'Parks', 'Farley',
  'Daugherty', 'Bernard', 'Ashley', 'Friedman', 'Potts', 'Truong', 'Costa', 'Correa',
  'Blevins', 'Nixon', 'Clements', 'Fry', 'Delarosa', 'Bentley', 'Hahn', 'Middleton',
  'Peck', 'Lucero', 'Boyle', 'Bautista', 'Maddox', 'Roth', 'Tran', 'Huynh',
  'Pham', 'Cheng', 'Kumar', 'Patel', 'Shah', 'Singh', 'Tan', 'Nguyen',
  'Li', 'Wang', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao',
  'Wu', 'Zhou', 'Xu', 'Sun', 'Ma', 'Zhu', 'Hu', 'Guo',
  'He', 'Gao', 'Lin', 'Luo', 'Song', 'Tang', 'Han', 'Xiao',
  'Zeng', 'Jiang', 'Pan', 'Cai', 'Cheng', 'Zhuang', 'Deng', 'Feng',
  'Gong', 'Hou', 'Jin', 'Kang', 'Lai', 'Liang', 'Meng', 'Ning',
  'Ouyang', 'Peng', 'Qian', 'Ruan', 'Shen', 'Tian', 'Wan', 'Xie',
  'Yan', 'Yao', 'Ye', 'Yin', 'Yuan', 'Yue', 'Zhai', 'Zheng',
];

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Spain', 'Italy',
  'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Belgium', 'Switzerland', 'Austria',
  'Ireland', 'Poland', 'Portugal', 'Greece', 'Czech Republic', 'Romania', 'Hungary', 'Bulgaria',
  'Croatia', 'Slovakia', 'Slovenia', 'Estonia', 'Latvia', 'Lithuania', 'Japan', 'South Korea',
  'China', 'India', 'Singapore', 'Hong Kong', 'Taiwan', 'Thailand', 'Malaysia', 'Indonesia',
  'Philippines', 'Vietnam', 'New Zealand', 'Brazil', 'Mexico', 'Argentina', 'Chile', 'Colombia',
  'Peru', 'Venezuela', 'South Africa', 'Egypt', 'Nigeria', 'Kenya', 'Morocco', 'Israel',
  'United Arab Emirates', 'Saudi Arabia', 'Turkey', 'Russia', 'Ukraine', 'Belarus', 'Kazakhstan',
];

const CHANNELS = ['Organic', 'Paid', 'Referral', 'Social', 'Email'];

// Generate a single user
function generateUser(id: number, rng: ReturnType<typeof seededRandom>): User {
  const firstName = pickOne(FIRST_NAMES);
  const lastName = pickOne(LAST_NAMES);
  const name = `${firstName} ${lastName}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@${pickOne(['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'example.org'])}`;

  // Plan distribution: 60% free, 30% pro, 10% business
  const plan = weightedPick<UserPlan>([
    { item: 'free', weight: 60 },
    { item: 'pro', weight: 30 },
    { item: 'business', weight: 10 },
  ]);

  // Status: 85% active, 10% invited, 5% suspended
  const status = weightedPick<UserStatus>([
    { item: 'active', weight: 85 },
    { item: 'invited', weight: 10 },
    { item: 'suspended', weight: 5 },
  ]);

  // Created at: distributed over last 2 years, more recent = more users
  const daysAgo = Math.floor(Math.pow(rng.next(), 1.5) * 730); // Bias toward recent
  const createdAt = new Date();
  createdAt.setDate(createdAt.getDate() - daysAgo);
  createdAt.setHours(randomInt(9, 17), randomInt(0, 59), randomInt(0, 59));

  // Last active: for active users, recent; for suspended, old
  let lastActiveAt: Date;
  if (status === 'suspended') {
    const inactiveDays = randomInt(30, 180);
    lastActiveAt = new Date(createdAt);
    lastActiveAt.setDate(lastActiveAt.getDate() + inactiveDays);
  } else if (status === 'invited') {
    // Invited users haven't been active yet
    lastActiveAt = new Date(createdAt);
  } else {
    // Active users: last active within last 30 days
    const activeDaysAgo = randomInt(0, 30);
    lastActiveAt = new Date();
    lastActiveAt.setDate(lastActiveAt.getDate() - activeDaysAgo);
  }

  // Ensure lastActiveAt >= createdAt
  if (lastActiveAt < createdAt) {
    lastActiveAt = new Date(createdAt);
  }

  const country = pickOne(COUNTRIES);
  const signupSource = pickOne(CHANNELS);

  // Calculate total spend and MRR based on plan
  let totalSpend = 0;
  let mrr = 0;

  if (plan === 'pro') {
    mrr = 29; // $29/month
    const monthsActive = Math.max(1, Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    totalSpend = mrr * monthsActive;
  } else if (plan === 'business') {
    mrr = 99; // $99/month
    const monthsActive = Math.max(1, Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    totalSpend = mrr * monthsActive;
  }

  return {
    id: `user_${id}`,
    name,
    email,
    plan,
    status,
    createdAt,
    lastActiveAt,
    country,
    signupSource,
    totalSpend: Math.round(totalSpend),
    mrr,
  };
}

// Generate all users (cached)
let allUsersCache: User[] | null = null;

function generateAllUsers(): User[] {
  if (allUsersCache) {
    return allUsersCache;
  }

  const users: User[] = [];
  const totalUsers = 1200; // Generate 1200 users
  const rng = seededRandom(12345); // Fixed seed for consistency

  for (let i = 1; i <= totalUsers; i++) {
    users.push(generateUser(i, rng));
  }

  allUsersCache = users;
  return users;
}

// Get users with filters
export function getUsers(filters: UserFilters = {}): PaginatedResult<User> {
  const {
    page = 1,
    pageSize = 25,
    search,
    status,
    plan,
    sort = { field: 'createdAt', direction: 'desc' },
  } = filters;

  let users = [...generateAllUsers()];

  // Apply search filter
  if (search) {
    const searchLower = search.toLowerCase();
    users = users.filter(
      (u) =>
        u.name.toLowerCase().includes(searchLower) ||
        u.email.toLowerCase().includes(searchLower)
    );
  }

  // Apply status filter
  if (status) {
    users = users.filter((u) => u.status === status);
  }

  // Apply plan filter
  if (plan) {
    users = users.filter((u) => u.plan === plan);
  }

  // Apply sorting
  users.sort((a, b) => {
    let aVal: string | number | Date;
    let bVal: string | number | Date;

    switch (sort.field) {
      case 'name':
        aVal = a.name;
        bVal = b.name;
        break;
      case 'email':
        aVal = a.email;
        bVal = b.email;
        break;
      case 'createdAt':
        aVal = a.createdAt.getTime();
        bVal = b.createdAt.getTime();
        break;
      case 'lastActiveAt':
        aVal = a.lastActiveAt.getTime();
        bVal = b.lastActiveAt.getTime();
        break;
      case 'totalSpend':
        aVal = a.totalSpend;
        bVal = b.totalSpend;
        break;
      default:
        aVal = a.createdAt.getTime();
        bVal = b.createdAt.getTime();
    }

    if (aVal < bVal) {
      return sort.direction === 'asc' ? -1 : 1;
    }
    if (aVal > bVal) {
      return sort.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const total = users.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const data = users.slice(start, end);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
  };
}

// Get user by ID
export function getUserById(id: string): User | null {
  const users = generateAllUsers();
  return users.find((u) => u.id === id) || null;
}

