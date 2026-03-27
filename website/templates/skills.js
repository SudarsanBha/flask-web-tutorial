//Evereything we work on Python is some kind of object of some kind of class
//If we are creating something in python, we basically creating an object which is an instance of a specific class. In that class defines the way in which that the object can interact in other things in program.
// whenever there is a . operator then some name and followed by () and may be there some arguments inside, that is usually a method acting on a pecific object.

//string = "hello"
//print(string.upper())

//method upper is acting on the object of type string that stored in string variable.

//Creating our own class
	
class Dog:  //Created a class called dog //blueprint for any objects that are type dog and and defining the operations what dog can do
	

	def __init__(self, name, age): // Is a special method, allows us to instantiate the object right when it is created. // This method will be called whenever we create a new Dog instance by writing Dog(), this method will be called and it will pass any arguments we put inside..
		self.name = name //we areated an attribute of the class dog which is name //we must store name somewhere sowe did here. 
		self.age = age

	def get_name(self):
		return self.name  

	def get_age(self):
		return self.age 

	def set_age(self, age):
		self.age = age

	def add_one(self, x): //we can make different methods that have different arguments associated with them or in parameters like x here. //when callinga method we must pass in a specific value/s that can operate.
		return x + 1

	def bark(self): //Created a method //method is a function inside of a class //all of the method starts with a parameter called self
		print('bark')





d = Dog("Tim", 31)
d.set_age(25)
print(d.name)

d2 = Dog("Bill", 32) // everytime we create a new dog object we will pass a name through self parameter //..we areated a dog and we gave it a name
print(d2.name)


d = Dog() //Creating the new instance of the class Dog, and d is gonna be an object that is type Dog //we have the variable called d that are assigned to an instance of the class Dog. 
d.bark() //we can call this method on Dog object because it is a class Dog
print(d.add_one(5))
print(type(d))


//We name the class first lesster must be Capital, inside calss, we define method




//Multiple classes
Students all have some grade assigned to the and they are all a part of a course. and the course will ahve some methods such as 
maximum grade of all students 
give us the average grade of all students 
tell us the lowest grade
SCHOOL MANAGEMENT SYSTEM


class Student:
	def __init__(self, name, age, grade):
		self.name = name
		self.age = age
		self.grade = grade

	def get_grade(self):
	return self.get_grade


class Course:
	def __init__(self, name, max_student):
		self.name = name
		self.max_student = max_student
		self.students = []

	def add_student(self, student)
		if len(self.students) < self.max_student:
			self.students.append(student)
			return True
		return False

	def get_average_grade(self):
		value = 0
		for student in self.students:
			value += student.get_grade()

		return value / len(self.students)

s1 = Student("Tim", 19, 95)
s2 = Student("Bill", 19, 75)
s3 = Student("jILL", 20, 85)

course = Course("Science", 2)
course.add_student(s1)
course.add_student(s2)
print(course.students[0].name)


//In order to inheritance name and age from both Cat and Dog classes, we first need to define another class 
class Pet: // Its a super class beacuse the main 2 classes will inherite the attributes from this class
	def __init__(self, name, age):
		self.name = name
		self.age = age

	def show(self):
		print(f"I am {self.name} and i am {self.age} years old")

	def speak(self):
		print("I dont know what to say")

class Cat(Pet):	//inheritancing the Pet class to Cat class
	def __init__(self, name, age, color)
		super().__init__(name, age) //super () inherites attributes from the super class that is Pet here.
		self.color = color

	def speak(self):
		print("Meow")

	def show(self):
		print(f"I am {self.name} and i am {self.age} years old and i am {self.color}")


class Dog(Pet): //Inheritancing the Pet class to Dog class
	def speak(self):
		print("Bark")

class Fish(Pet):
	pass

//NOW LETS PRINT IT
p = Pet("Tim", 11)
p.show()

c = Cat("Bill", 13, "Brown")
c.show()

f = Fish("Bubbles", 123)
f.speak()




//class attributes and classmethod

class Person:
	number_of_people = 0 //This line is a class attributes because it does not use self thats why its not a regular attributes.
	Gravity =9.8					//it is not defined inside any of the methods. because it is designed for the entire class
	
	def __init__(self, name):
		self.name = name

	@classmethod
	def number_of_people_(cls):
		return cls.number_of_people

	@classmethod
	def add_person(cls):
		cls.number_of_people += 1

p1 = Person("Tim")
p2 = Person("Jill")
print(Person.number_of_people_())

//Static methods























































