import 'package:flutter/material.dart';

class FirstPage extends StatelessWidget {
  const FirstPage({super.key});

  @override
  Widget build(BuildContext context) {
    void dTap(){
      print(2222+333);
    }
    return Scaffold(
      backgroundColor: Colors.grey,

      appBar: AppBar(

        backgroundColor: Colors.white,
        leading: GestureDetector(onDoubleTap: dTap, child: Icon(Icons.menu))
      ),
      body: Center(
        child: GestureDetector(
          onDoubleTap: dTap,
          child: Container(
            height: 200,
            width: 200,
            color: Colors.blue,
            child: Text('Enter your details'),
          )
        )
      )
    );
  }
}