import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UserService } from '../user/user.service'
import { RegisterDto } from './dto/register.dto'
import * as bcrypt from 'bcrypt'

// Service for handling authentication logic
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
    const user = await this.userService.findByUsername(username)
    if (!user) {
      return null
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return null
    }

    return user
  }

  async login(user: any) {
    const payload = { sub: user._id, username: user.username }
    return {
      token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    }
  }

  async register(registerDto: RegisterDto) {
    const { username, email, password } = registerDto
    const hashedPassword = await bcrypt.hash(password, 10)
    return this.userService.create(username, email, hashedPassword)
  }
}
